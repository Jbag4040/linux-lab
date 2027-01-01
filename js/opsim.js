/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Simulated server operations (chapter "Deploying and Managing a Server"): systemd units, nginx sites, TLS
// certificates, symbolic links, archives, rsync and the first-hour tools. It works on the same `sys` state and
// filesystem as shell.js and netsim.js. Tool output stays in English, as on a real server; generic errors use messages.js.
import { m } from './messages.js?v=20270101194153';

export const DOMAIN = 'shop.example.com';
export const appJs = (v, extra = '') => `// Shop, release ${v}\n${extra}const http = require('node:http');\nhttp.createServer((req, res) => res.end('Shop ${v}\\n')).listen(process.env.PORT);\n`;
const UNIT = '[Unit]\nDescription=Shop web application\nAfter=network.target\n\n[Service]\nUser=www-data\nEnvironment=PORT=3000\nExecStart=/usr/bin/node /srv/shop/current/server.js\nRestart=on-failure\n\n[Install]\nWantedBy=multi-user.target\n';
const SITE = `server {\n    listen 80;\n    server_name ${DOMAIN};\n    location / {\n        proxy_pass http://127.0.0.1:3000;\n    }\n}\n`;
const PKG = { fail2ban: 'Fail2Ban Service', 'unattended-upgrades': 'Unattended Upgrades Shutdown', docker: 'Docker Application Container Engine', prometheus: 'Monitoring system and time series database', 'prometheus-node-exporter': 'Prometheus exporter for machine metrics', 'grafana-server': 'Grafana instance', auditd: 'Security Auditing Service' };
const PKG_PORT = { prometheus: [9090, '@prom'], 'prometheus-node-exporter': [9100, '@node'], 'grafana-server': [3000, '@graf'] };
const PROM0 = 'global:\n  scrape_interval: 15s\n\nscrape_configs:\n  - job_name: prometheus\n    static_configs:\n      - targets: ["localhost:9090"]\n';
const DIRECTIVES = ['server', 'upstream', 'least_conn', 'listen', 'server_name', 'root', 'index', 'location', 'proxy_pass', 'proxy_set_header', 'return', 'ssl_certificate', 'ssl_certificate_key', 'access_log', 'error_log', 'client_max_body_size', 'add_header', 'try_files'];

export const opsState = () => ({ tz: 'America/New_York', pending: 14, us: { docker: { on: true, en: true } }, loaded: {}, sites: [], certs: {}, renewTested: false, nextPid: 9100 });

// The files every lab starts with: the release folders, and a `deploy` folder with ready-made configuration.
export function seedOps(put, home) {
  const root = { o: 'root', g: 'root' };
  put('/etc/os-release', 'PRETTY_NAME="Ubuntu 24.04 LTS"\nNAME="Ubuntu"\nVERSION_ID="24.04"\nID=ubuntu\nID_LIKE=debian\n', root);
  put('/etc/nginx/sites-available', null, root); put('/etc/nginx/sites-enabled', null, root); put('/etc/systemd/system', null, root);
  put('/srv/shop', null, root); put('/srv/shop/releases', null, root); put('/srv/shop/releases/v1', null, root);
  put('/srv/shop/releases/v1/server.js', appJs('v1'), root);
  put('/srv/shop/current', null, { t: 'l', c: undefined, m: '777', to: ['srv', 'shop', 'releases', 'v1'], tx: '/srv/shop/releases/v1', ...root });
  put(home + '/deploy/shop.service', UNIT); put(home + '/deploy/shop.conf', SITE); put(home + '/deploy/v2/server.js', appJs('v2'));
}

export function createOps({ sys, read, write, node, raw, abs, acc, accParent, isRoot, setSt, users, base, target, login, rpath }) {
  const need = () => { setSt(1); return m('rootReq'); };
  const fail = (t, n = 1) => { setSt(n); return t; };
  const unitPath = n => `/etc/systemd/system/${n}.service`;
  const log = (n, t, pid) => (sys.journal[n] ??= []).push(`Dec 13 13:${String(5 + (sys.journal[n].length % 50)).padStart(2, '0')}:00 net-lab ${pid ? `${n}[${pid}]` : 'systemd[1]'}: ${t}`);
  const cfg = t => { const o = {}; for (const l of (t ?? '').split('\n')) { const k = /^\s*(\w+)=(.*)$/.exec(l); if (k) o[k[1]] = o[k[1]] && k[1] === 'Environment' ? o[k[1]] + ' ' + k[2].trim() : k[2].trim(); } return o; };
  const desc = n => PKG[n] ?? (cfg(sys.loaded[n]).Description || n);

  // ---- nginx sites
  const enabled = () => { const d = node(abs('/etc/nginx/sites-enabled')); return d?.c ? Object.keys(d.c).sort().map(k => '/etc/nginx/sites-enabled/' + k) : []; };
  function nginxTest() { // '' when the configuration is fine, otherwise nginx's own error line
    for (const f of enabled()) {
      const t = read(f);
      if (t === null) return `open() "${f}" failed (2: No such file or directory)`;
      let depth = 0; const ls = t.split('\n');
      for (let i = 0; i < ls.length; i++) {
        const l = ls[i].replace(/#.*$/, '').trim(); if (!l) continue;
        const w = /^[\w]+/.exec(l)?.[0];
        if (w && !DIRECTIVES.includes(w)) return `unknown directive "${w}" in ${f}:${i + 1}`;
        if (!/[;{}]$/.test(l)) return `invalid parameter or missing ";" in ${f}:${i + 1}`;
        depth += (l.match(/\{/g) ?? []).length - (l.match(/\}/g) ?? []).length;
        if (depth < 0) return `unexpected "}" in ${f}:${i + 1}`;
      }
      if (depth) return `unexpected end of file, expecting "}" in ${f}:${ls.length}`;
    }
    return '';
  }
  function loadSites() {
    sys.sites = enabled().map(f => { const t = read(f) ?? ''; return { file: f, names: (/server_name\s+([^;]+);/.exec(t)?.[1] ?? '').split(/\s+/).filter(Boolean), ports: [...t.matchAll(/listen\s+(\d+)/g)].map(x => +x[1]), root: /\broot\s+([^;]+);/.exec(t)?.[1], pool: (() => { const u = /proxy_pass\s+http:\/\/([a-z_][\w-]*)\s*;/i.exec(t)?.[1], b = u && u !== 'localhost' && new RegExp(`upstream\\s+${u}\\s*\\{([^}]*)\\}`).exec(t); return b ? [...b[1].matchAll(/server\s+([\d.]+:\d+)/g)].map(x => x[1]) : null; })(), proxy: +(/proxy_pass\s+http:\/\/(?:127\.0\.0\.1|localhost):(\d+)/.exec(t)?.[1] ?? 0) }; });
    sys.nginxPorts = [...new Set([...[...(read('/etc/nginx/nginx.conf') ?? '').matchAll(/listen\s+(\d+)/g)].map(x => +x[1]), ...sys.sites.flatMap(s => s.ports)])];
  }

  // ---- systemd units
  const load = n => { const t = read(unitPath(n)); if (t !== null && sys.loaded[n] === undefined) sys.loaded[n] = t; return sys.loaded[n]; };
  const procOf = n => sys.extra.find(p => p.unit === n);
  function stopUnit(n, quiet) { sys.extra = sys.extra.filter(p => p.unit !== n); const u = (sys.us[n] ??= {}); if (u.on && !quiet) log(n, `Stopped ${desc(n)}.`); u.on = false; u.failed = false; }
  function startUnit(n) {
    const u = (sys.us[n] ??= {}); if (PKG[n]) {
      if (sys.extra.some(p => p.unit === n)) return;
      const pt = PKG_PORT[n], e = pt && sys.extra.some(p => p.port === pt[0]) ? `listen tcp :${pt[0]}: bind: address already in use` : startHook(n);
      if (e) { u.on = false; u.failed = true; log(n, `level=error err="${e}"`, 9000); log(n, `${n}.service: Failed with result 'exit-code'.`); return; }
      u.on = true; u.failed = false; if (pt) sys.extra.push({ pid: sys.nextPid++, user: n === 'grafana-server' ? 'grafana' : 'prometheus', cpu: 0.3, mem: 2.1, cmd: '/usr/bin/' + n, port: pt[0], http: pt[1], unit: n }); return;
    }
    if (procOf(n)) return;
    const c = cfg(sys.loaded[n]), [exe, script] = (c.ExecStart ?? '').split(/\s+/), port = +(/PORT=(\d+)/.exec(c.Environment ?? '')?.[1] ?? 0), pid = sys.nextPid++;
    const die = (why, code) => { u.on = false; u.failed = true; log(n, why, pid); log(n, `${n}.service: Main process exited, code=exited, status=${code}`); log(n, `${n}.service: Failed with result 'exit-code'.`); };
    log(n, `Started ${desc(n)}.`);
    if (c.User && !users()[c.User]) return die(`Failed to determine user credentials: No such process (${c.User})`, '217/USER');
    const known = /^\/usr\/bin\/(node|python3|bash)$/.test(exe ?? ''), bin = known ? null : node(abs(exe || '/none'));
    if (!exe || (!known && (bin?.t !== 'f' || !(+bin.m[0] & 1)))) return die(`Unable to locate executable '${exe || ''}': No such file or directory`, '203/EXEC');
    const code = known ? read(script ?? '') : bin.d;
    if (known && code === null) return die(`Error: Cannot find module '${script ?? ''}'`, '1/FAILURE');
    const thrown = /^throw new Error\('([^']*)'\)/m.exec(code);
    if (thrown) return die(`Error: ${thrown[1]}`, '1/FAILURE');
    if (port && (sys.extra.some(p => p.port === port) || (sys.svc.nginx && sys.nginxPorts.includes(port)))) return die(`Error: listen EADDRINUSE: address already in use 0.0.0.0:${port}`, '1/FAILURE');
    u.on = true; u.failed = false;
    sys.extra.push({ pid, user: c.User || 'root', cpu: 0.2, mem: 1.4, cmd: c.ExecStart, unit: n, ...(port ? { port, http: /end\('([^']*?)(?:\\n)?'\)/.exec(code)?.[1] ?? 'OK' } : {}) });
  }
  // Package installation: Debian and Ubuntu start a new service at once and enable it at boot.
  let startHook = () => '';
  function installed(n) { if (n === 'prometheus' && read('/etc/prometheus/prometheus.yml') === null) write('/etc/prometheus/prometheus.yml', PROM0); if (n === 'grafana-server') ensure('/etc/grafana/provisioning/datasources'); sys.us[n] = { on: false, en: true }; startUnit(n); }
  function removed(n) { sys.extra = sys.extra.filter(p => p.unit !== n); delete sys.us[n]; }
  // Called by the shell when a process that belongs to a unit is killed: systemd may start it again.
  function killed(n, sig) {
    const r = cfg(sys.loaded[n]).Restart ?? 'no', again = r === 'always' || (r === 'on-failure' && sig === 9);
    sys.extra = sys.extra.filter(p => p.unit !== n); sys.us[n].on = false;
    log(n, `${n}.service: Main process exited, code=killed, status=${sig === 9 ? '9/KILL' : '15/TERM'}`);
    if (again) { log(n, `${n}.service: Scheduled restart job, restart counter is at 1.`); startUnit(n); } else if (sig === 9) sys.us[n].failed = true;
  }
  function systemctl(a) {
    const flags = a.filter(x => x[0] === '-'), pos = a.filter(x => x[0] !== '-'), [verb, rawName] = pos, n = (rawName ?? '').replace(/\.service$/, ''), now = flags.includes('--now');
    if (flags.includes('--failed')) { const f = Object.keys(sys.us).filter(k => sys.us[k].failed); if (sys.adm?.mountFailed) return `  UNIT LOAD ACTIVE SUB DESCRIPTION\n● data.mount loaded failed failed /data\n${f.map(k => `● ${k}.service loaded failed failed ${desc(k)}\n`).join('')}\n${f.length + 1} loaded units listed.`; return `  UNIT LOAD ACTIVE SUB DESCRIPTION\n${f.map(k => `● ${k}.service loaded failed failed ${desc(k)}\n`).join('')}\n${f.length} loaded units listed.`; }
    if (verb === 'daemon-reload') { if (!isRoot()) return need(); for (const k of Object.keys(node(abs('/etc/systemd/system'))?.c ?? {})) { if (/\.service$/.test(k)) sys.loaded[k.slice(0, -8)] = read('/etc/systemd/system/' + k) ?? ''; else if (/\.service\.d$/.test(k)) sys.adm.drops[k.slice(0, -10)] = Object.keys(node(abs('/etc/systemd/system/' + k)).c ?? {}).map(f => read(`/etc/systemd/system/${k}/${f}`) ?? '').join('\n'); } return ''; }
    if (verb === 'list-timers') return `NEXT                        LEFT     UNIT\nMon 2026-12-14 00:00:00     10h left logrotate.timer\nMon 2026-12-14 06:12:00     17h left apt-daily-upgrade.timer${sys.apt.installed.includes('certbot') ? '\nMon 2026-12-14 03:41:00     14h left certbot.timer' : ''}`;
    if (n === 'nginx' && ['reload', 'start', 'restart'].includes(verb)) {
      const bad = nginxTest();
      if (bad) { if (verb !== 'reload') sys.svc.nginx = false; log('nginx', `nginx: [emerg] ${bad}`, 701); return fail(m('jobFailed', 'nginx')); }
      if (verb === 'reload') { if (!sys.svc.nginx) return fail('nginx.service is not active, cannot reload.'); loadSites(); log('nginx', 'signal process started, configuration reloaded', 701); return ''; }
      const r = base.systemctl(pos); if (sys.svc.nginx) loadSites(); return r;
    }
    if (n === 'ssh' || n === 'nginx') { if (verb === 'reload') return base.systemctl(['restart', n]); const r = base.systemctl(pos); if (now && verb === 'enable') return systemctl(['start', n]) || r; if (now && verb === 'disable') return base.systemctl(['stop', n]); return r; }
    const known = PKG[n] ? !!sys.us[n] : load(n) !== undefined;
    if (!known) return base.systemctl(pos);
    const u = (sys.us[n] ??= {}), stale = !PKG[n] && read(unitPath(n)) !== sys.loaded[n] ? `Warning: The unit file of ${n}.service changed on disk. Run 'systemctl daemon-reload' to reload units.` : '';
    if (verb === 'cat') return `# ${unitPath(n)}\n${(read(unitPath(n)) ?? sys.loaded[n] ?? '').replace(/\n$/, '')}`;
    if (verb === 'is-active') { const s = u.on ? 'active' : u.failed ? 'failed' : 'inactive'; if (!u.on) setSt(3); return s; }
    if (verb === 'is-enabled') { if (!u.en) setSt(1); return u.en ? 'enabled' : 'disabled'; }
    if (verb === 'status') {
      const p = procOf(n); if (!u.on) setSt(3);
      return `${stale ? stale + '\n' : ''}${u.on ? '●' : u.failed ? '×' : '○'} ${n}.service - ${desc(n)}\n     Loaded: loaded (${PKG[n] ? '/lib/systemd/system/' + n + '.service' : unitPath(n)}; ${u.en ? 'enabled' : 'disabled'})\n     Active: ${u.on ? 'active (running)' : u.failed ? 'failed (Result: exit-code)' : 'inactive (dead)'}${p ? `\n   Main PID: ${p.pid} (${p.cmd.split(' ')[0].split('/').pop()})` : ''}${sys.journal[n]?.length ? '\n\n' + sys.journal[n].slice(-4).join('\n') : ''}`;
    }
    if (!['start', 'stop', 'restart', 'reload', 'enable', 'disable'].includes(verb)) return base.systemctl(pos);
    if (!isRoot()) return need();
    if (verb === 'enable' || verb === 'disable') { u.en = verb === 'enable'; if (now) u.en ? startUnit(n) : stopUnit(n); return u.en ? `Created symlink /etc/systemd/system/multi-user.target.wants/${n}.service.` : ''; }
    if (verb === 'reload' && PKG[n]) { const e = startHook(n); if (e) { log(n, `level=error msg="Error reloading config" err="${e}"`, 9000); return fail(m('jobFailed', n)); } return ''; }
    if (verb !== 'start') stopUnit(n, verb !== 'stop');
    if (verb !== 'stop') startUnit(n);
    return stale;
  }

  // ---- archives: the content is packed into the file text, so an archive survives cp, scp, rsync and uploads
  const PRE = 'gzip-archive:', pack = o => PRE + btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))) + '\n';
  const unpack = t => { try { return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.slice(PRE.length).trim()), c => c.charCodeAt(0)))); } catch { return null; } };
  const flat = (n, p, out) => { if (n.t === 'd') { out[p + '/'] = null; for (const k of Object.keys(n.c).sort()) flat(n.c[k], p + '/' + k, out); } else out[p] = n.t === 'l' ? { l: n.tx } : { d: n.d, m: n.m }; return out; };
  const ensure = p => { let q = ''; for (const s of abs(p)) { q += '/' + s; if (!node(abs(q))) { const pn = node(abs(q.slice(0, q.lastIndexOf('/')) || '/')); if (pn?.t !== 'd') return false; pn.c[s] = { t: 'd', c: {}, m: '755' }; } } return node(abs(p))?.t === 'd'; };
  const linkTo = (dirParts, text) => { const a = text.startsWith('/') ? [] : [...dirParts]; for (const s of text.split('/')) { if (!s || s === '.') continue; if (s === '..') a.pop(); else a.push(s); } return a; };

  const commands = {
    systemctl,
    nginx(a) {
      if (a[0] !== '-t' && a[0] !== '-T') return `${m('usage')}: nginx -t`;
      if (!isRoot()) return need();
      const e = nginxTest();
      return e ? fail(`nginx: [emerg] ${e}\nnginx: configuration file /etc/nginx/nginx.conf test failed`) : (setSt(0), 'nginx: the configuration file /etc/nginx/nginx.conf syntax is ok\nnginx: configuration file /etc/nginx/nginx.conf test is successful');
    },
    sshd(a) {
      if (a[0] !== '-t') return `${m('usage')}: sshd -t`;
      if (!isRoot()) return need();
      const ok = /^(Port|PermitRootLogin|PasswordAuthentication|PubkeyAuthentication|X11Forwarding|PermitEmptyPasswords|AllowUsers|AllowGroups|AuthenticationMethods|LogLevel|MaxAuthTries|Include|KbdInteractiveAuthentication|UsePAM)$/;
      const ls = (read('/etc/ssh/sshd_config') ?? '').split('\n');
      for (let i = 0; i < ls.length; i++) {
        const [k, v] = ls[i].trim().split(/\s+/); if (!k || k[0] === '#') continue;
        if (!ok.test(k)) return fail(`/etc/ssh/sshd_config: line ${i + 1}: Bad configuration option: ${k}`, 255);
        if (!v) return fail(`/etc/ssh/sshd_config line ${i + 1}: missing argument.`, 255);
        if (/Authentication$|PermitRootLogin/.test(k) && !/^(yes|no|prohibit-password)$/.test(v)) return fail(`/etc/ssh/sshd_config line ${i + 1}: unsupported option "${v}".`, 255);
      }
      return '';
    },
    uname: a => (a.includes('-r') ? '6.8.0-generic' : a.includes('-a') ? 'Linux net-lab 6.8.0-generic #1 SMP x86_64 GNU/Linux' : 'Linux'),
    hostnamectl: () => ' Static hostname: net-lab\nOperating System: Ubuntu 24.04 LTS\n          Kernel: Linux 6.8.0-generic\n    Architecture: x86-64',
    timedatectl(a) {
      if (a[0] === 'set-timezone') {
        if (!isRoot()) return need();
        if (!/^(UTC|Etc\/UTC|[A-Z][A-Za-z]+\/[A-Z][A-Za-z_]+)$/.test(a[1] ?? '')) return fail(`Failed to set time zone: Invalid or not installed time zone '${a[1] ?? ''}'`);
        sys.tz = a[1]; return '';
      }
      return `               Time zone: ${sys.tz}\nSystem clock synchronized: yes\n             NTP service: active`;
    },
    last: () => 'student  pts/0   192.168.1.20   Sun Dec 13 09:20   still logged in\nstudent  pts/0   192.168.1.20   Sat Dec 12 17:02 - 18:40  (01:38)\nreboot   system boot  6.8.0-generic  Tue Dec  1 10:01   still running',
    tee(a, inp) {
      const app = a.includes('-a'), fs = a.filter(x => x[0] !== '-');
      for (const f of fs) {
        const n = node(abs(f)), pa = abs(f); pa.pop();
        if (n?.t === 'd') return fail(`tee: ${f}: ${m('isdir')}`);
        if (node(pa)?.t !== 'd') return fail(`tee: ${f}: ${m('nofile')}`);
        if (n ? !acc(f, 2) : !accParent(f, 3)) return fail(`tee: ${f}: ${m('denied')}`);
        const t = (inp ?? '').replace(/\n?$/, '\n'); if (n) n.d = (app ? n.d : '') + t; else write(f, t);
      }
      return (inp ?? '').replace(/\n$/, '');
    },
    ln(a) {
      const fl = a.filter(x => x[0] === '-').join(''), [to0, at] = a.filter(x => x[0] !== '-'), to = to0?.replace(/^~(?=\/|$)/, '/' + abs('~').join('/')); // the shell writes out the ~ before ln sees it
      if (!to || !fl.includes('s')) return `${m('usage')}: ln -s TARGET LINK`;
      let parts = abs(at ?? to.split('/').pop()); const cur = raw(parts), into = node(parts);
      if (into?.t === 'd' && !(cur?.t === 'l' && /[nT]/.test(fl))) parts = [...parts, to.replace(/\/+$/, '').split('/').pop()]; // without -n a link to a folder is followed, as in real life
      const name = parts.at(-1), dirp = parts.slice(0, -1), d = node(dirp), p = '/' + parts.join('/');
      if (d?.t !== 'd' || !name) return fail(`ln: ${p}: ${m('nofile')}`);
      if (!accParent(p, 3)) return fail(`ln: ${p}: ${m('denied')}`);
      if (d.c[name] && (!fl.includes('f') || d.c[name].t === 'd')) return fail(`ln: ${p}: ${m('exists')}`);
      d.c[name] = { t: 'l', to: linkTo(dirp, to), tx: to, m: '777', ...(isRoot() ? { o: 'root', g: 'root' } : {}) };
      return '';
    },
    readlink(a) { const f = a.find(x => x[0] !== '-'), n = f && raw(abs(f)); if (n?.t !== 'l') { setSt(1); return ''; } return a.includes('-f') ? '/' + n.to.join('/') : n.tx; },
    tar(a) {
      const u = `${m('usage')}: tar -czf ARCHIVE.tar.gz [-C DIR] PATH | tar -tzf ARCHIVE | tar -xzf ARCHIVE [-C DIR]`;
      const op = /^-?[a-z]+$/.test(a[0] ?? '') ? a[0].replace('-', '') : '', rest = a.slice(1); let dirp = '.', file = null; const paths = [];
      if (op.includes('f')) file = rest.shift();
      for (let i = 0; i < rest.length; i++) { if (rest[i] === '-C') dirp = rest[++i] ?? '.'; else if (rest[i] === '-f') file = rest[++i]; else paths.push(rest[i]); }
      if (!file || !/[ctx]/.test(op)) return u;
      const j = p => (p.startsWith('/') || p.startsWith('~') ? p : dirp.replace(/\/$/, '') + '/' + p);
      if (op.includes('c')) {
        if (!paths.length) return fail('tar: Cowardly refusing to create an empty archive', 2);
        const o = {};
        for (const p of paths) { const n = node(abs(j(p))); if (!n) return fail(`tar: ${p}: ${m('nofile')}`, 2); if (!acc(j(p), 4)) return fail(`tar: ${p}: ${m('denied')}`, 2); flat(n, p.replace(/^[~/]+|\/+$/g, '') || 'root', o); }
        const pd = abs(file); pd.pop();
        if (node(pd)?.t !== 'd') return fail(`tar: ${file}: ${m('nofile')}`, 2);
        if (!accParent(file, 3)) return fail(`tar: ${file}: ${m('denied')}`, 2);
        write(file, pack(o)); return op.includes('v') ? Object.keys(o).join('\n') : '';
      }
      const t = read(file); if (t === null) return fail(`tar: ${file}: ${m('nofile')}`, 2);
      const o = t.startsWith(PRE) ? unpack(t) : null; if (!o) return fail('gzip: stdin: not in gzip format\ntar: Error is not recoverable: exiting now', 2);
      if (op.includes('t')) return Object.keys(o).join('\n');
      if (node(abs(dirp))?.t !== 'd') return fail(`tar: ${dirp}: ${m('nofile')}`, 2);
      if (!acc(dirp, 3)) return fail(`tar: ${dirp}: ${m('denied')}`, 2);
      for (const [p, v] of Object.entries(o)) {
        const full = dirp.replace(/\/$/, '') + '/' + p;
        if (v === null) { ensure(full); continue; }
        const parts = abs(full), name = parts.pop(); if (!ensure('/' + parts.join('/'))) continue;
        node(parts).c[name] = v.l !== undefined ? { t: 'l', to: linkTo(parts, v.l), tx: v.l, m: '777' } : { t: 'f', d: v.d, m: v.m };
      }
      return op.includes('v') ? Object.keys(o).join('\n') : '';
    },
    rsync(a) {
      const fl = a.filter(x => x[0] === '-'), dry = fl.some(x => /^-\w*n/.test(x) || x === '--dry-run'), del = fl.includes('--delete'), [from, to] = a.filter(x => x[0] !== '-');
      if (!from || !to) return `${m('usage')}: rsync -a [--delete] SOURCE/ user@host:PATH/`;
      if (/^[^/]+:/.test(from)) return `${m('usage')}: rsync -a SOURCE/ user@host:PATH/`;
      const n = node(abs(from)); if (!n) return fail(`rsync: ${from}: ${m('nofile')}`, 23);
      if (!acc(from, 4)) return fail(`rsync: ${from}: ${m('denied')}`, 23);
      if (n.t === 'd' && !fl.some(x => /^-\w*[ar]/.test(x))) return 'skipping directory ' + from;
      const all = flat(n, '.', {}), top = n.t === 'f' || !from.endsWith('/') ? abs(from).at(-1) : '';
      const list = Object.entries(all).filter(([, v]) => v?.d !== undefined).map(([p, v]) => [[top, p.replace(/^\.\/?/, '')].filter(Boolean).join('/'), v.d]);
      const done = `sending incremental file list\n${list.map(x => x[0]).join('\n')}\n\nsent ${list.reduce((t, x) => t + x[1].length, 0)} bytes${dry ? ' (DRY RUN)' : ''}`;
      if (/^[^/]+:/.test(to)) {
        const [spec, ...pp] = to.split(':'), t = target(spec), err = login(t); if (err) return fail(err, 255);
        const rp = rpath(pp.join(':')); if (dry) return done;
        if (del) for (const f of Object.keys(t.r.files)) if (f.startsWith(rp + '/') && !list.some(x => rp + '/' + x[0] === f)) delete t.r.files[f];
        for (const [p, d] of list) t.r.files[rp + '/' + p] = d;
        return done;
      }
      if (dry) return done;
      if (!(node(abs(to)) ? acc(to, 3) : accParent(to, 3))) return fail(`rsync: ${to}: ${m('denied')}`, 23);
      if (!ensure(to)) return fail(`rsync: ${to}: ${m('nofile')}`, 11);
      if (del) for (const k of Object.keys(node(abs(to)).c)) if (!list.some(x => x[0].split('/')[0] === k)) delete node(abs(to)).c[k];
      for (const [p, d] of list) { const full = to.replace(/\/$/, '') + '/' + p; ensure(full.slice(0, full.lastIndexOf('/'))); write(full, d); }
      return done;
    },
    certbot(a) {
      if (!sys.apt.installed.includes('certbot')) return fail(`certbot: ${m('notfound')}`, 127);
      if (!isRoot()) return need();
      if (a[0] === 'certificates') { const c = Object.keys(sys.certs); return c.length ? 'Found the following certs:\n' + c.map(d => `  Certificate Name: ${d}\n    Domains: ${d}\n    Certificate Path: /etc/letsencrypt/live/${d}/fullchain.pem`).join('\n') : 'No certificates found.'; }
      if (a[0] === 'renew') { const c = Object.keys(sys.certs); if (!c.length) return 'No renewals were attempted.'; if (!a.includes('--dry-run')) return 'The following certificates are not due for renewal yet:\n' + c.map(d => `  /etc/letsencrypt/live/${d}/fullchain.pem`).join('\n'); sys.renewTested = true; return 'Simulating renewal of an existing certificate\nCongratulations, all simulated renewals succeeded:\n' + c.map(d => `  /etc/letsencrypt/live/${d}/fullchain.pem (success)`).join('\n'); }
      const d = a[a.findIndex(x => x === '-d' || x === '--domain') + 1];
      if (!a.includes('--nginx') || !a.some(x => x === '-d' || x === '--domain') || !d) return `${m('usage')}: certbot --nginx -d DOMAIN | certbot renew --dry-run`;
      if (!sys.apt.installed.includes('python3-certbot-nginx')) return fail('The requested nginx plugin does not appear to be installed');
      const s = sys.svc.nginx && sys.sites.find(x => x.names.includes(d));
      if (!s) return fail(`Could not automatically find a matching server block for ${d}. Set the \`server_name\` directive to use the Nginx installer.`);
      if (!sys.fw.includes('80/tcp')) return fail(`Certbot failed to authenticate some domains.\n  Domain: ${d}\n  Type:   connection\n  Detail: Fetching http://${d}/.well-known/acme-challenge/: Timeout during connect (likely firewall problem)`);
      if (!sys.certs[d]) {
        sys.certs[d] = true;
        const n = node(abs(s.file)); if (!/listen\s+443/.test(n.d)) n.d = n.d.replace(/(\n\s*)(listen 80;)/, `$1$2$1listen 443 ssl;$1ssl_certificate /etc/letsencrypt/live/${d}/fullchain.pem;$1ssl_certificate_key /etc/letsencrypt/live/${d}/privkey.pem;`);
        loadSites();
      }
      return `Successfully received certificate.\nCertificate is saved at: /etc/letsencrypt/live/${d}/fullchain.pem\nKey is saved at:         /etc/letsencrypt/live/${d}/privkey.pem\nDeploying certificate\nSuccessfully deployed certificate for ${d}\nCongratulations! You have successfully enabled HTTPS on https://${d}`;
    },
  };
  return { commands, killed, loadSites, ensure, installed, removed, onStart: f => { startHook = f; } };
}

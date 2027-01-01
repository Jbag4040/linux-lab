/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Simulated networking and services: routes, DNS, ports, firewall, and systemd-style service control.
// Scenarios break things by changing `sys` or files; commands read that state to decide what to print.
import { m } from './messages.js?v=20270101035358';
const NAMES = { 'example.com': '93.184.216.34', 'google.com': '142.250.80.46', web01: '10.0.0.21', db01: '10.0.0.22', web02: '10.0.0.23', app01: '10.20.0.31', rocky01: '10.0.0.41', 'shop.example.com': '192.168.1.50', 'checkip.amazonaws.com': '192.0.2.1' };
export const HOME_IP = '192.0.2.44'; // the public address this lab has on the simulated internet
const CODES = { 200: 'OK', 301: 'Moved Permanently', 403: 'Forbidden', 404: 'Not Found', 502: 'Bad Gateway' };
// The public key that ssh-keygen creates for a user (the lab uses one fixed, fake key per user name).
export const pubKey = u => `ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${u}Lab ${u}@net-lab`;
const SSHD0 = 'Port 22\nPermitRootLogin yes\nPasswordAuthentication yes\nPubkeyAuthentication yes\nX11Forwarding yes\n';
const DESC = { ssh: 'OpenBSD Secure Shell server', nginx: 'A high performance web server' };
const isIp = h => /^\d+\.\d+\.\d+\.\d+$/.test(h);
const isLocal = h => ['localhost', '127.0.0.1', '192.168.1.50'].includes(h);
const GOOD_DNS = /nameserver\s+(192\.168\.1\.1|8\.8\.8\.8|1\.1\.1\.1)\b/;

export function createNet({ read, write, files, isRoot }) {
  const sys = {}, hooks = {};
  const reset = () => Object.assign(sys, { svc: { ssh: true, nginx: true }, route: true, nginxPorts: [80], deny: [], fw: ['22/tcp', '80/tcp'], extra: [], sshdLoaded: SSHD0, fwDeny: [], fwFrom: [], addr: '192.168.1.50/24', conns: [{ l: '192.168.1.50:22', p: '192.168.1.20:50211' }], apt: { updated: false, installed: ['openssh-server', 'nginx', 'curl', 'coreutils', 'bash', 'vim-tiny'] }, remote: remotes(), enabled: { ssh: true, nginx: true }, cron: '',
    journal: {
      ssh: ['Dec 11 08:00:01 net-lab systemd[1]: Started OpenBSD Secure Shell server.', 'Dec 11 08:00:01 net-lab sshd[612]: Server listening on 0.0.0.0 port 22.', 'Dec 11 09:20:07 net-lab sshd[844]: Accepted publickey for student from 192.168.1.20 port 50211'],
      nginx: ['Dec 11 08:00:02 net-lab systemd[1]: Started A high performance web server.', 'Dec 11 08:00:02 net-lab nginx[701]: start worker processes', 'Dec 11 10:05:11 net-lab nginx[702]: client 10.0.0.5 GET /index.html 200'],
    } });
    const remotes = () => ({
    web01: { name: 'web01', ip: '10.0.0.21', users: ['deploy'], keys: [], ports: [22, 80], svc: { nginx: 'active', ssh: 'active' }, up: '41 days',
      dirs: ['/home/deploy/incoming', '/var/www'], files: { '/var/www/notes.txt': 'Deploy window is Friday 18:00.\nKeep the old release for one week.\n', '/var/www/index.html': '<h1>Shop</h1>\n', '/home/deploy/server-notes.txt': 'web01 notes: nightly restart at 04:00\n' } },
    db01: { name: 'db01', ip: '10.0.0.22', users: ['deploy'], keys: [], ports: [22, 5432], svc: { postgresql: 'active', ssh: 'active' }, up: '12 days',
      dirs: ['/home/deploy/backups'], files: { '/home/deploy/backups/db-2026-12-08.sql': 'dump of 2026-12-08\n', '/home/deploy/backups/db-2026-12-09.sql': 'dump of 2026-12-09\n', '/home/deploy/backups/db-2026-12-10.sql': 'dump of 2026-12-10\n' } },
  });
  const dnsOk = () => GOOD_DNS.test(read('/etc/resolv.conf') || '');
  const ports = () => [...(sys.svc.ssh ? [22] : []), ...(sys.svc.nginx ? sys.nginxPorts : []), ...sys.extra.filter(p => p.port).map(p => p.port)];
  const lookup = h => isIp(h) || isLocal(h) ? { ip: h } : !dnsOk() ? { err: 'nameFail' } : NAMES[h] ? { ip: NAMES[h] } : { err: 'nameUnknown' };
  const reachable = ip => isLocal(ip) || ip === '192.168.1.1' || (sys.route && (!ip.startsWith('10.20.') || !!sys.adm?.wg)); // 10.20.0.0/24 is private: only the VPN leads there
  const LINK = 'default via 192.168.1.1 dev eth0\n192.168.1.0/24 dev eth0 scope link src 192.168.1.50';

  const remoteOf = h => Object.values(sys.remote).find(r => r.name === h || r.ip === h);
  // A cloud server is also behind its security group, which drops everything that no rule allows.
  const cloudOpen = (r, p) => { if (!r.cloud) return true; const i = sys.cloud.inst.find(x => x.id === r.cloud), g = sys.cloud.sgs.find(x => x.name === i?.sg); return i?.state === 'running' && !!g?.rules.some(u => u.port === p && ['0.0.0.0/0', HOME_IP + '/32'].includes(u.cidr)); };
  const fwAllows = p => sys.fw.includes(p + '/tcp') && !sys.fwDeny.includes(String(p));
  // Fetches a URL: { err } or { code, body, local }.
  const http = (url, hostHeader) => {
    const u = /^(?:https?:\/\/)?([^:/]+)(?::(\d+))?(\/[^?#]*)?/.exec(url || '');
    if (!u) return { err: `curl: ${m('try')}: curl localhost` };
    const tls = /^https:/.test(url), [, host, port = tls ? 443 : 80, path = '/'] = u;
    const app = isLocal(host) && sys.extra.find(p => p.port === +port && p.http !== undefined);
    if (app) return { code: 200, body: hooks[app.http]?.(url) ?? app.http, path };
    const own = isLocal(host) && +port !== 80 && sys.svc.nginx && (sys.sites ?? []).find(x => x.ports.includes(+port));
    if (isLocal(host) && !hostHeader && !own) return sys.svc.nginx && sys.nginxPorts.includes(+port) ? { code: 200, body: '<html><h1>Welcome to nginx!</h1></html>', local: true, path } : { err: `curl: (7) ${host}:${port}: ${m('refused')}` };
    const r = lookup(host);
    if (r.err) return { err: `curl: (6) ${m('resolve')}: ${host}` };
    if (r.ip === '192.168.1.50' || (isLocal(host) && (hostHeader || own))) { // one of the sites this server publishes under its own name
      const nm = hostHeader ?? own?.names?.[0] ?? host, s = sys.svc.nginx && sys.nginxPorts.includes(+port) && (sys.sites.find(x => x.names.includes(nm) && x.ports.includes(+port)) ?? { none: true });
      if (!isLocal(host) && !fwAllows(+port)) return { err: `curl: (28) ${host}:${port}: ${m('ncTimeout')}` };
      if (!s) return { err: `curl: (7) ${host}:${port}: ${m('refused')}` };
      if (tls && !sys.certs[nm]) return { err: `curl: (60) SSL certificate problem: unable to get local issuer certificate (${nm})` };
      if (s.none) return { code: 200, body: '<html><h1>Welcome to nginx!</h1></html>', path };
      if (s.pool) { const l = s.pool.map(x => remoteOf(x.split(':')[0])).filter(x => x?.ports.includes(80)); if (!l.length) return { code: 502, body: '<h1>502 Bad Gateway</h1>', path }; sys.rr = (sys.rr ?? 0) + 1; return { code: 200, body: l[(sys.rr - 1) % l.length].files['/var/www/index.html'] ?? '', path }; }
      if (s.proxy) { const p = sys.extra.find(x => x.port === s.proxy && x.http !== undefined); return p ? { code: 200, body: p.http, path } : { code: 502, body: '<h1>502 Bad Gateway</h1>', path }; }
      const t = s.root && read(s.root + (path === '/' ? '/index.html' : path));
      return t == null ? { code: 404, body: '404 Not Found', path } : { code: 200, body: t, path };
    }
    if (!reachable(r.ip)) return { err: `curl: (7) ${host}:${port}: ${m('unreach')}` };
    if (host === 'checkip.amazonaws.com') return { code: 200, body: HOME_IP, path };
    const rem = remoteOf(r.ip);
    if (!rem) return { code: 200, body: '<html><h1>Example Domain</h1></html>', path };
    if (!cloudOpen(rem, +port)) return { err: `curl: (28) ${host}:${port}: ${m('ncTimeout')}` };
    if (!rem.ports.includes(+port)) return { err: `curl: (7) ${host}:${port}: ${m('refused')}` };
    const body = rem.files['/var/www' + (path === '/' ? '/index.html' : path)];
    return body === undefined ? { code: 404, body: '404 Not Found', path } : { code: 200, body, path };
  };
  const ZONES = {
    'example.com': { A: ['93.184.216.34'], MX: ['10 mail.example.com.'], NS: ['a.iana-servers.net.', 'b.iana-servers.net.'], TXT: ['"v=spf1 -all"'] },
    'google.com': { A: ['142.250.80.46'], MX: ['10 smtp.google.com.'], NS: ['ns1.google.com.'], TXT: ['"v=spf1 include:_spf.google.com ~all"'] },
    'shop.example.com': { A: ['192.168.1.50'] }, web01: { A: ['10.0.0.21'] }, db01: { A: ['10.0.0.22'] },
  };

  const commands = {
    ip(a) {
      const s = a.join(' ');
      if (/^a(ddr)?\b/.test(s)) return '1: lo: <LOOPBACK,UP> mtu 65536\n    inet 127.0.0.1/8 scope host lo\n2: eth0: <BROADCAST,MULTICAST,UP> mtu 1500\n    inet ' + sys.addr + ' brd 192.168.1.255 scope global eth0';
      if (/^r(oute)?$/.test(s)) return sys.route ? LINK : LINK.split('\n')[1];
      if (/^r(oute)? add default via /.test(s)) { if (!/via 192\.168\.1\.1$/.test(s)) return m('badGw'); sys.route = true; return ''; }
      return `${m('try')}: ip a   or   ip route`;
    },
    ping(a) {
      let count = 4, host;
      for (let i = 0; i < a.length; i++) { if (a[i] === '-c') count = Math.min(+a[++i] || 4, 10); else if (a[i][0] !== '-') host = a[i]; }
      if (!host) return `ping: ${m('needDest')}`;
      const r = lookup(host);
      if (r.err) return `ping: ${host}: ${m(r.err)}`;
      if (!reachable(r.ip)) return `ping: connect: ${m('unreach')}`;
      const ms = r.ip === '192.168.1.1' ? 0.8 : isLocal(r.ip) ? 0.05 : 11;
      let out = `PING ${host} (${r.ip}) 56 bytes of data.\n`;
      for (let i = 1; i <= count; i++) out += `64 bytes from ${r.ip}: icmp_seq=${i} ttl=117 time=${(ms + i * 0.1).toFixed(1)} ms\n`;
      return out + `--- ${host} ping statistics ---\n${count} packets transmitted, ${count} received, 0% packet loss`;
    },
    nslookup(a) {
      if (!a[0]) return `${m('usage')}: nslookup HOST`;
      const r = lookup(a[0]);
      return r.err ? (dnsOk() ? `** ${a[0]}: ${m('nxdomain')}` : `;; ${m('nsTimeout')}`) : `Server:  192.168.1.1\n\nName:    ${a[0]}\nAddress: ${r.ip}`;
    },
    nc(a) {
      const [host, port] = a.filter(x => x[0] !== '-');
      if (!host || !port) return `${m('usage')}: nc -zv HOST PORT`;
      const p = +port, ok = m('ncOk', host, port), no = `nc: ${host} ${port}: ${m('refused')}`, to = `nc: ${host} ${port}: ${m('ncTimeout')}`;
      if (['localhost', '127.0.0.1'].includes(host)) return ports().includes(p) ? ok : no;
      if (host === '192.168.1.50') return !ports().includes(p) ? no : fwAllows(p) ? ok : to;
      const r = lookup(host);
      if (r.err) return `nc: ${host}: ${m(r.err)}`;
      if (!reachable(r.ip)) return to;
      const rem = remoteOf(r.ip);
      return !rem || !cloudOpen(rem, p) ? to : rem.ports.includes(p) ? ok : no;
    },
    traceroute(a) {
      const host = a.find(x => x[0] !== '-');
      if (!host) return `${m('usage')}: traceroute HOST`;
      const r = lookup(host);
      if (r.err) return `traceroute: ${host}: ${m(r.err)}`;
      const head = `traceroute to ${host} (${r.ip}), 30 hops max`, row = (n, ip, ms) => ` ${n}  ${ip}  ${ms} ms`;
      if (isLocal(r.ip) && r.ip !== '192.168.1.1') return head + '\n' + row(1, r.ip, '0.05');
      if (!sys.route) return head + '\n 1  * * *\n 2  * * *\n 3  * * *';
      const hops = remoteOf(r.ip) ? ['192.168.1.1', '10.0.0.1', r.ip] : ['192.168.1.1', '10.20.0.1', '72.14.215.1', r.ip];
      return head + '\n' + hops.map((ip, i) => row(i + 1, ip, (0.8 + i * 3.4).toFixed(1))).join('\n');
    },
    dig(a) {
      const short = a.includes('+short'), rest = a.filter(x => x[0] !== '+'), types = ['A', 'MX', 'NS', 'TXT'];
      const type = rest.find(x => types.includes(x.toUpperCase()))?.toUpperCase() ?? 'A', name = rest.find(x => !types.includes(x.toUpperCase()));
      if (!name) return `${m('usage')}: dig [TYPE] HOST`;
      if (!dnsOk()) return `;; ${m('nsTimeout')}`;
      const z = ZONES[name], recs = z?.[type] ?? [];
      if (short) return recs.join('\n');
      const status = z ? 'NOERROR' : 'NXDOMAIN';
      return `; <<>> dig <<>> ${name}\n;; status: ${status}\n\n;; ANSWER SECTION:\n` + recs.map(x => `${(name + '.').padEnd(15)} 300 IN ${type.padEnd(4)} ${x}`).join('\n') + `\n\n;; Query time: 12 msec\n;; SERVER: 192.168.1.1#53`;
    },
    netplan(a) {
      if (a[0] !== 'apply') return `${m('usage')}: netplan apply`;
      if (!isRoot()) return m('rootReq');
      const t = read('/etc/netplan/01-net.yaml') ?? '', gw = /gateway4:\s*(\S+)/.exec(t)?.[1], ad = [...t.matchAll(/addresses:\s*\[([^\]]*)\]/g)].map(x => x[1].split(',')[0].trim());
      if (!gw || ad.length < 2) return 'Error: invalid YAML in /etc/netplan/01-net.yaml';
      sys.route = gw === '192.168.1.1'; sys.addr = ad[0];
      write('/etc/resolv.conf', `nameserver ${ad[1]}\n`);
      return '';
    },
    curl(a) {
      let hostHeader, url, fmt = null, quiet = false; const fl = [];
      for (let i = 0; i < a.length; i++) {
        if (a[i] === '-H') hostHeader = /^Host:\s*(\S+)/i.exec(a[++i] ?? '')?.[1] ?? hostHeader;
        else if (a[i] === '-o') quiet = a[++i] === '/dev/null'; else if (a[i] === '-w') fmt = a[++i] ?? ''; else if (a[i][0] === '-') fl.push(a[i]); else url ??= a[i];
      }
      const has = c => fl.some(x => /^-\w+$/.test(x) && x.includes(c)), h = http(url, hostHeader);
      if (h.err) return h.err;
      if (has('f') && h.code >= 400) return `curl: (22) The requested URL returned error: ${h.code}`;
      if (fmt !== null) return (quiet ? '' : h.body) + fmt.replace('%{http_code}', h.code).replace(/\\n$/, '');
      if (quiet) return '';
      if (has('I')) return `HTTP/1.1 ${h.code} ${CODES[h.code] ?? ''}\nServer: nginx\nContent-Type: text/html`;
      return (h.local ? 'HTTP/1.1 200 OK\n' : '') + h.body.replace(/\n$/, '');
    },
    ss(a = []) {
      const fl = a.join('');
      if (fl && !fl.includes('l')) return 'State  Recv-Q Send-Q Local Address:Port  Peer Address:Port\n' + sys.conns.filter(c => ports().includes(+c.l.split(':')[1])).map(c => `ESTAB  0      0      ${c.l.padEnd(19)} ${c.p}`).join('\n');
      return 'Netid State  Local Address:Port\n' + ports().map(p => { const x = sys.extra.find(e => e.port === p); return `tcp   LISTEN 0.0.0.0:${p}` + (x ? `  users:(("${x.cmd.split(' ')[0]}",pid=${x.pid}))` : ''); }).join('\n') + '\nudp   UNCONN 127.0.0.53:53';
    },
    systemctl(a) {
      const [verb, raw] = a, n = (raw || '').replace('.service', '');
      if (!['status', 'start', 'stop', 'restart', 'enable', 'disable', 'is-active', 'is-enabled'].includes(verb) || !n) return `${m('try')}: systemctl status ssh`;
      if (!(n in DESC)) return m('noUnit', n);
      const log = t => sys.journal[n].push(`Dec 11 11:${String(sys.journal[n].length % 60).padStart(2, '0')}:00 net-lab ${n}[${n === 'ssh' ? 612 : 701}]: ${t}`);
      if (verb === 'status') return `${sys.svc[n] ? '●' : '○'} ${n}.service - ${DESC[n]}\n     Loaded: loaded (/lib/systemd/system/${n}.service; ${sys.enabled[n] ? 'enabled' : 'disabled'})\n     Active: ${sys.svc[n] ? 'active (running) since Fri 2026-12-11 08:00:01' : 'inactive (dead)'}`;
      if (verb === 'is-active') return sys.svc[n] ? 'active' : 'inactive';
      if (verb === 'is-enabled') return sys.enabled[n] ? 'enabled' : 'disabled';
      if (verb === 'enable' || verb === 'disable') { sys.enabled[n] = verb === 'enable'; return ''; }
      sys.svc[n] = verb !== 'stop';
      if (n === 'ssh' && verb !== 'stop') sys.sshdLoaded = read('/etc/ssh/sshd_config') ?? '';
      if (n === 'nginx' && verb !== 'stop') {
        sys.nginxPorts = files('/etc/nginx').filter(f => /\.conf$/.test(f) && !f.includes('/sites-available/')).flatMap(f => [...(read(f) || '').matchAll(/listen\s+(\d+)/g)].map(x => +x[1]));
        const clash = sys.extra.find(p => p.port && sys.nginxPorts.includes(p.port));
        if (clash) { sys.svc.nginx = false; log(`bind() to 0.0.0.0:${clash.port} failed (98: Address already in use)`); log('Failed to start A high performance web server.'); return m('jobFailed', n); }
      }
      log(verb === 'stop' ? `Stopped ${DESC[n]}.` : `Started ${DESC[n]}.`);
      return '';
    },
    ufw(a) {
      const spec = a.slice(1).join(' '), port = x => /^\d+(\/tcp)?$/.test(x ?? '') && x.replace('/tcp', '');
      const rules = () => [...sys.fw.map(p => `${p.padEnd(26)}ALLOW IN    Anywhere`), ...sys.fwDeny.map(p => `${p.padEnd(26)}DENY IN     Anywhere`), ...sys.fwFrom.map(f => `${f.split(' ')[0].padEnd(26)}ALLOW IN    ${f.split(' ')[2]}`), ...sys.deny.map(ip => `${'Anywhere'.padEnd(26)}DENY IN     ${ip}`)];
      if (a[0] === 'status') { const n = a[1] === 'numbered'; return 'Status: active\n\n' + (n ? '     ' : '') + 'To'.padEnd(26) + 'Action      From\n' + rules().map((r, i) => (n ? `[${String(i + 1).padStart(2)}] ` : '') + r).join('\n'); }
      if (a[0] === 'deny' && a[1] === 'from' && /^\d+\.\d+\.\d+\.\d+$/.test(a[2])) { if (!sys.deny.includes(a[2])) sys.deny.push(a[2]); return m('ruleAdded'); }
      const cidr = x => x && Object.assign(x, { 1: x[1].includes('/') ? x[1] : x[1] + '/32' }), from = cidr(/^from (\d+\.\d+\.\d+\.\d+(?:\/\d+)?) to any port (\d+)(?: proto tcp)?$/.exec(spec)); // an address without a mask is one machine
      if (a[0] === 'allow' && from) { const f = `${from[2]}/tcp from ${from[1]}`; if (!sys.fwFrom.includes(f)) sys.fwFrom.push(f); return m('ruleAdded'); }
      if (a[0] === 'allow' && port(a[1])) { const p = port(a[1]); if (!sys.fw.includes(p + '/tcp')) sys.fw.push(p + '/tcp'); sys.fwDeny = sys.fwDeny.filter(x => x !== p); return m('ruleAdded'); }
      if (a[0] === 'deny' && port(a[1])) { const p = port(a[1]); if (!sys.fwDeny.includes(p)) sys.fwDeny.push(p); sys.fw = sys.fw.filter(x => x !== p + '/tcp'); return m('ruleAdded'); }
      if (a[0] === 'delete') {
        const d = a.slice(2).join(' '), df = cidr(/^from (\d+\.\d+\.\d+\.\d+(?:\/\d+)?) to any port (\d+)(?: proto tcp)?$/.exec(d));
        if (a[1] === 'allow' && df) { const f = `${df[2]}/tcp from ${df[1]}`, n = sys.fwFrom.length; sys.fwFrom = sys.fwFrom.filter(x => x !== f); return n === sys.fwFrom.length ? m('ruleNone') : m('ruleDeleted'); }
        if (a[1] === 'allow' && port(a[2])) { const f = port(a[2]) + '/tcp', n = sys.fw.length; sys.fw = sys.fw.filter(x => x !== f); return n === sys.fw.length ? m('ruleNone') : m('ruleDeleted'); }
        if (a[1] === 'deny' && port(a[2])) { const p = port(a[2]), n = sys.fwDeny.length; sys.fwDeny = sys.fwDeny.filter(x => x !== p); return n === sys.fwDeny.length ? m('ruleNone') : m('ruleDeleted'); }
      }
      return `${m('try')}: ufw status   or   ufw allow 443/tcp`;
    },
  };
  return { sys, hooks, reset, commands, http };
}

/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Simulated shell: an in-memory filesystem, a tokenizer with pipes, redirects and wildcards, and a command table.
// To add a command, add a function to `commands`. It receives (args, input) and returns output text;
// `input` is the previous command's output when used in a pipeline, otherwise null.
import { createNet, pubKey } from './netsim.js?v=20270101194153';
import { m, getLang } from './messages.js?v=20270101194153';
import { createInterp } from './script.js?v=20270101194153';
import { MAN } from './man.js?v=20270101194153';
import { trm } from './i18n-texts.js?v=20270101194153';
import { createOps, opsState, seedOps } from './opsim.js?v=20270101194153';
import { createCloud, cloudState, seedCloud } from './cloudsim.js?v=20270101194153';
import { createAdmin, adminState, adminRemotes, seedAdmin } from './adminsim.js?v=20270101194153';
const dir = c => ({ t: 'd', c, m: '755' });
const file = (d = '', mode = '644') => ({ t: 'f', d, m: mode });
export const CLEAR = '\f'; // returned by `clear`; the terminal wipes its screen when it sees this

const AUTH_LOG = [
  'Dec 11 08:00:02 sshd[612]: Server listening on 0.0.0.0 port 22',
  'Dec 11 09:14:31 sshd[801]: Failed password for root from 203.0.113.45 port 52114 ssh2',
  'Dec 11 09:14:35 sshd[801]: Failed password for root from 203.0.113.45 port 52118 ssh2',
  'Dec 11 09:20:07 sshd[844]: Accepted publickey for student from 192.168.1.20 port 50211',
  'Dec 11 09:41:12 sshd[912]: Failed password for admin from 203.0.113.45 port 52301 ssh2',
].join('\n') + '\n';
const SERVER_LOG = [
  '2026-12-10 08:00:01 INFO service started', '2026-12-10 08:00:05 INFO listening on port 80', '2026-12-10 08:12:44 WARN slow response from database',
  '2026-12-10 08:15:02 ERROR database connection lost', '2026-12-10 08:15:09 INFO retrying connection', '2026-12-10 08:15:12 ERROR database connection lost',
  '2026-12-10 09:30:30 INFO connection restored', '2026-12-10 10:05:11 WARN disk usage at 81 percent', '2026-12-10 11:42:50 ERROR upload failed for user mara',
  '2026-12-10 12:00:00 INFO nightly job finished', '2026-12-10 13:21:37 ERROR timeout while calling payment api', '2026-12-10 14:00:03 INFO service healthy',
].join('\n') + '\n';
const NAMES = 'mango\napple\nbanana\napple\ncherry\nbanana\napple\n';
const ACCESS = [
  '10.0.0.5 GET /index.html 200', '10.0.0.8 GET /about.html 200', '10.0.0.5 GET /shop.html 200', '10.0.0.9 POST /login 401', '10.0.0.5 GET /index.html 304',
  '10.0.0.8 GET /index.html 200', '10.0.0.9 POST /login 401', '10.0.0.9 POST /login 200', '10.0.0.5 GET /about.html 200',
].join('\n') + '\n';

export function createShell() {
  let root, cwd, hist, unk = [], errs = [], acct, user = 'student', sudoed = false, st = 0, stSet = false;
  const setSt = n => { st = n; stSet = true; };

  const owned = (n, o, g) => Object.assign(n, { o, g });
  // Rebuilds /etc/passwd and /etc/group from the account tables.
  function syncAcct() {
    const e = root.c.etc.c;
    e.passwd = owned(file(Object.entries(acct.users).map(([n, u]) => `${n}:x:${u.uid}:${acct.groups[u.g].gid}::${u.home}:${n === 'www-data' ? '/usr/sbin/nologin' : '/bin/bash'}`).join('\n') + '\n'), 'root', 'root');
    e.group = owned(file(Object.entries(acct.groups).map(([n, g]) => `${n}:x:${g.gid}:${g.members.join(',')}`).join('\n') + '\n'), 'root', 'root');
  }
  // Scenario helper: put('/srv/x', 'text' or null for a folder, { m: '640', o: 'root', g: 'root' }).
  function put(p, d, extra) {
    const parts = abs(p), name = parts.pop(); let n = root;
    for (const s of parts) { n.c[s] ??= dir({}); n = deref(n.c[s]); }
    n.c[name] = Object.assign(d === null ? dir({}) : file(d), extra ?? {});
  }

  function reset(setup) {
    root = dir({
      home: dir({ [user]: dir({
        'readme.txt': file('Welcome to the lab.\n'), 'secret.txt': file('api-key=abc123\n'),
        projects: dir({
          'report.txt': file('Q4 report draft\n'), 'report-old.txt': file('outdated figures\n'), 'todo.txt': file('call the supplier\n'),
          'data1.csv': file('id,total\n1,40\n'), 'data2.csv': file('id,total\n2,55\n'), 'data3.csv': file('id,total\n3,12\n'),
          'server.log': file(SERVER_LOG), 'names.txt': file(NAMES), 'access.log': file(ACCESS),
        }),
        archive: dir({}),
        scripts: dir({ 'backup.sh': file('echo Starting backup...\necho Backup complete.\n'), 'deploy.sh': file('echo Deploying...\necho Deploy finished.\n'), 'notes.txt': file('team notes\n') }),
      }) }),
      srv: owned(dir({ web: owned(dir({ 'index.html': owned(file('<h1>Hello</h1>\n'), 'root', 'root') }), 'root', 'root') }), 'root', 'root'),
      var: dir({ log: dir({
        syslog: file('Dec 11 08:00:01 net-lab systemd: Started OpenBSD Secure Shell server.\n'), 'auth.log': file(AUTH_LOG),
        'kern.log': file('Dec 11 08:00:00 net-lab kernel: Linux version 6.8\n'), nginx: dir({ 'access.log': file('10.0.0.5 GET /index.html 200\n'), 'error.log': file('') }),
      }) }),
      etc: dir({
        hostname: file('net-lab\n'), hosts: file('127.0.0.1 localhost\n192.168.1.1 gateway\n'), 'resolv.conf': file('nameserver 192.168.1.1\n'),
        netplan: owned(dir({ '01-net.yaml': owned(file('network:\n  version: 2\n  ethernets:\n    eth0:\n      addresses: [192.168.1.50/24]\n      gateway4: 192.168.1.1\n      nameservers:\n        addresses: [192.168.1.1]\n'), 'root', 'root') }), 'root', 'root'),
        ssh: owned(dir({ sshd_config: owned(file('Port 22\nPermitRootLogin yes\nPasswordAuthentication yes\nPubkeyAuthentication yes\nX11Forwarding yes\n'), 'root', 'root') }), 'root', 'root'),
        nginx: dir({ 'nginx.conf': file('server {\n    listen 80;\n    root /var/www/html;\n}\n') }),
      }),
    });
    acct = {
      users: { root: { uid: 0, g: 'root', home: '/root' }, 'www-data': { uid: 33, g: 'www-data', home: '/var/www' } },
      groups: { root: { gid: 0, members: [] }, sudo: { gid: 27, members: [user] }, shadow: { gid: 42, members: [] }, 'www-data': { gid: 33, members: [] } },
    };
    for (const [i, n] of [user, 'alice', 'bob'].entries()) if (!acct.users[n]) { acct.users[n] = { uid: 1000 + i, g: n, home: '/home/' + n }; acct.groups[n] ??= { gid: 1000 + i, members: [] }; }
    syncAcct();
    root.c.etc.c.shadow = owned(file('root:$6$salt$hash:19700:0:99999:7:::\n' + user + ':$6$salt$hash:20800:0:99999:7:::\n', '640'), 'root', 'shadow');
    cwd = '/home/' + user;
    hist = []; unk = []; errs = [];
    interp.reset();
    sudoed = false;
    net.reset();
    Object.assign(net.sys, opsState(), cloudState(), adminState()); Object.assign(net.sys.remote, adminRemotes());
    seedOps(put, '/home/' + user); seedCloud(put, '/home/' + user); seedAdmin(put, '/home/' + user); cloud.syncHosts();
    net.sys.extra = [{ pid: 3100, user, cpu: 0.1, mem: 0.1, cmd: '/usr/bin/sleep-worker --idle' }];
    // `sh` lets a setup prepare the server with ordinary command lines, which leave no trace in the learner's history.
    setup?.({ sys: net.sys, write, put, acct, user, sync: syncAcct, sh: Object.assign((...cmds) => { for (const c of cmds) run(c, true); unk = []; errs = []; }, { read }) });
    cloud.syncHosts();
    interp.reset(); cwd = '/home/' + user; sudoed = false;
  }

  const abs = p => {
    let a = p.startsWith('/') ? [] : cwd.split('/').filter(Boolean);
    if (p.startsWith('~')) { a = ['home', user]; p = p.slice(1); }
    for (const s of p.split('/')) { if (!s || s === '.') continue; s === '..' ? a.pop() : a.push(s); }
    return a;
  };
  // Symbolic links are nodes { t: 'l', to: [absolute path parts], tx: 'text as typed' }. `node` follows them, `raw` does not.
  const node = (a, hop = 0) => { let n = root; for (const s of a) { if (!n || n.t !== 'd') return null; n = n.c[s]; if (n?.t === 'l') n = hop > 8 ? null : node(n.to, hop + 1); } return n || null; };
  const deref = n => (n?.t === 'l' ? node(n.to, 1) : n);
  const raw = a => { const p = a.slice(0, -1), d = node(p); return a.length ? d?.c?.[a.at(-1)] ?? null : root; };
  const parentOf = p => { const a = abs(p), name = a.pop(); return [node(a), name]; };
  const mode = n => (n.t === 'd' ? 'd' : n.t === 'l' ? 'l' : '-') + [...n.m].map(d => (d & 4 ? 'r' : '-') + (d & 2 ? 'w' : '-') + (d & 1 ? 'x' : '-')).join('');
  const lines = s => (s === '' ? [] : s.replace(/\n$/, '').split('\n'));
  const walk = parts => { const n = node(parts); if (!n || (n.t === 'd' && raw(parts)?.t === 'l')) return []; if (n.t === 'f') return ['/' + parts.join('/')]; return Object.keys(n.c).sort().flatMap(k => walk([...parts, k])); };
  // A pattern of grep and sed as a JavaScript expression. In the basic form + ? | ( ) { } are ordinary signs unless a backslash
  // stands before them; in the extended form (-E) it is the other way round. null: not a valid pattern, take it literally.
  function regex(p, ext, flags = '', word) {
    let o = '', set = false;
    for (let i = 0; i < p.length; i++) {
      const c = p[i];
      if (set) { o += c === '\\' ? '\\\\' : c; if (c === ']') set = false; continue; }
      if (c === '\\') { const n = p[++i] ?? '\\'; o += /[+?|(){}]/.test(n) ? (ext ? '\\' + n : n) : /[wWsSbBd1-9]/.test(n) ? '\\' + n : '\\' + n.replace(/[A-Za-z]/, '$&'); continue; }
      if (c === '[' && p.indexOf(']', i + 1) > 0) { set = true; o += '['; if (p[i + 1] === '^') { o += '^'; i++; } continue; }
      if (!ext && /[+?|(){}]/.test(c)) { o += '\\' + c; continue; }
      if (c === '*' && (!o || o === '^')) { o += '\\*'; continue; }
      if (c === '^' && o && !ext) { o += '\\^'; continue; } if (c === '$' && i < p.length - 1 && !ext) { o += '\\$'; continue; }
      o += /[\]/]/.test(c) ? '\\' + c : c;
    }
    try { return new RegExp(word ? `\\b(?:${o})\\b` : o, flags); } catch { return null; }
  }
  const globRe = p => new RegExp('^' + p.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$');

  // Permission model. Only nodes with an owner (`o`) are enforced; older seeded files stay open so earlier chapters keep working.
  const member = g => g === user || !!acct.groups[g]?.members.includes(user);
  const isRoot = () => sudoed || user === 'root';
  const dg = n => (n.o === undefined || n.o === user ? 0 : member(n.g) ? 1 : 2);
  const can = (n, bit) => !n || n.o === undefined || isRoot() || (+n.m[dg(n)] & bit) === bit;
  const acc = (p, bit) => { let n = root; for (const s of abs(p)) { if (!can(n, 1)) return false; n = deref(n.c?.[s]); if (!n) return true; } return can(n, bit); };
  const accParent = (p, bit) => { const a = abs(p); a.pop(); return acc('/' + a.join('/'), bit); };

  // Reads the named files, or the pipeline input when no file is named.
  const src = (cmd, files, input) => {
    if (!files.length) return { text: input ?? '' };
    let text = '';
    for (const f of files) {
      const n = node(abs(f));
      if (!n) return { err: `${cmd}: ${f}: ${m('nofile')}` };
      if (n.t === 'd') return { err: `${cmd}: ${f}: ${m('isdir')}` };
      if (!acc(f, 4)) return { err: `${cmd}: ${f}: ${m('denied')}` };
      text += n.d;
    }
    return { text };
  };
  // Splits arguments into single-letter flags, flags that take a value (listed in `valued`), and plain operands.
  function parse(a, valued = '') {
    const o = { f: new Set(), v: {}, files: [] };
    for (let i = 0; i < a.length; i++) {
      const x = a[i];
      if (/^-\d+$/.test(x)) o.v.n = x.slice(1);
      else if (x[0] === '-' && x.length > 1) {
        for (let j = 1; j < x.length; j++) {
          if (valued.includes(x[j])) { o.v[x[j]] = x.slice(j + 1) || a[++i]; break; }
          o.f.add(x[j]);
        }
      } else o.files.push(x);
    }
    return o;
  }
  function transfer(cmd, a, move) {
    const o = parse(a), rec = o.f.has('r') || o.f.has('R');
    if (o.files.length < 2) return `${cmd}: ${m('missing')}`;
    const dst = o.files.at(-1), srcs = o.files.slice(0, -1), dn = node(abs(dst)), intoDir = dn?.t === 'd';
    if (srcs.length > 1 && !intoDir) return `${cmd}: ${dst}: ${m('notdir')}`;
    for (const s of srcs) {
      const sn = node(abs(s));
      if (!sn) return `${cmd}: ${s}: ${m('nofile')}`;
      if (!acc(s, 4) || (move && !accParent(s, 3))) return `${cmd}: ${s}: ${m('denied')}`;
      if (sn.t === 'd' && !rec && !move) return `${cmd}: ${s}: ${m('isdir')}`;
      const [dp, dname] = intoDir ? [dn, abs(s).at(-1)] : parentOf(dst);
      if (!dp || dp.t !== 'd' || !dname) return `${cmd}: ${dst}: ${m('nofile')}`;
      if (!(intoDir ? acc(dst, 3) : accParent(dst, 3))) return `${cmd}: ${dst}: ${m('denied')}`;
      const from = abs(s), to = intoDir ? [...abs(dst), dname] : abs(dst); // refuse to put a folder inside itself (mv / /x made the tree loop forever)
      if (sn.t === 'd' && to.length > from.length && from.every((x, k) => x === to[k])) return `${cmd}: ${s}: ${m('intoSelf')}`;
      dp.c[dname] = move ? raw(abs(s)) ?? sn : structuredClone(sn);
      if (move) { const [sp, sname] = parentOf(s); if (!(sp === dp && sname === dname)) delete sp.c[sname]; }
    }
    return '';
  }

  const commands = {
    pwd: () => cwd,
    whoami: () => user,
    hostname: () => 'net-lab',
    clear: () => CLEAR,
    echo(a) {
      let e = false;
      while (a[0] && /^-[neE]+$/.test(a[0])) { if (a[0].includes('e')) e = true; a = a.slice(1); }
      const t = a.join(' ');
      return e ? t.replace(/\\n/g, '\n').replace(/\\t/g, '\t').replace(/\\\\/g, '\\') : t;
    },
    help: () => `${m('cmds')}: pwd ls cd mkdir touch cat echo cp mv rm chmod chown chgrp id groups useradd groupadd usermod userdel ps pgrep pkill kill killall top uptime free df du journalctl crontab head tail wc grep sort uniq cut find sed sudo whoami hostname traceroute dig wget netplan ssh ssh-keygen ssh-copy-id scp apt dpkg which tree nmap ip ping nslookup nc curl ss systemctl ufw bash printf seq date test clear help\nln readlink tee tar rsync uname hostnamectl timedatectl last nginx sshd certbot aws jq docker terraform kubectl virsh git python3 ansible ansible-playbook restic promtool psql pg_dump createdb sftp awk lsblk parted mkfs.ext4 blkid mount umount visudo ipcalc networkctl resolvectl sysctl nft iptables tcpdump wg wg-quick aa-status auditctl ausearch vmstat iostat iotop systemd-analyze\n${m('redir')}\n${m('manHint')}`,

    man(a) {
      if (!a[0]) return m('manUsage');
      const cmd = a[0].toLowerCase();
      const page = MAN[cmd];
      if (!page) return m('noManPage', cmd);
      const l = getLang();
      const desc = trm(cmd, l)?.desc ?? page.desc;
      const what = trm(cmd, l)?.what ?? page.what;
      const lines = [
        `${m('manName')}`, `    ${cmd} - ${what}`, '',
        `${m('manSynopsis')}`, `    ${page.synopsis}`, '',
        `${m('manDesc')}`, `    ${desc}`,
      ];
      if (page.examples?.length) {
        lines.push('', `${m('manExamples')}`, ...page.examples.map(e => `    ${e}`));
      }
      return lines.join('\n');
    },

    ls(a) {
      const o = parse(a), paths = o.files.length ? o.files : ['.'], long = o.f.has('l');
      const row = (k, c) => `${mode(c)} 1 ${(c.o ?? user).padEnd(8)} ${(c.g ?? user).padEnd(8)} ${String(c.t === 'f' ? Math.round(c.sz ?? c.d.length) : c.t === 'l' ? c.tx.length : 4096).padStart(5)} Dec 11 ${k}${c.t === 'l' ? ' -> ' + c.tx : ''}`;
      const show = n => { const names = Object.keys(n.c).filter(k => o.f.has('a') || k[0] !== '.').sort(); return long ? names.map(k => row(k, n.c[k])).join('\n') : names.join('  '); };
      return paths.map(p => {
        const rw = raw(abs(p)), n = node(abs(p));
        if (long && rw?.t === 'l' && !p.endsWith('/')) return row(p, rw);
        if (!n) return `ls: ${p}: ${m('nofile')}`;
        if (!acc(p, 4)) return `ls: ${p}: ${m('denied')}`;
        if (n.t === 'f' || o.f.has('d')) return long ? row(p, n) : p;
        return (paths.length > 1 ? `${p}:\n` : '') + show(n);
      }).join('\n');
    },
    cd(a) {
      const p = a[0] || '~', n = node(abs(p));
      if (!n) return `cd: ${p}: ${m('nofile')}`;
      if (n.t !== 'd') return `cd: ${p}: ${m('notdir')}`;
      if (!acc(p, 1)) return `cd: ${p}: ${m('denied')}`;
      cwd = '/' + abs(p).join('/');
    },
    mkdir(a) {
      const o = parse(a);
      if (!o.files.length) return `mkdir: ${m('missing')}`;
      for (const f of o.files) {
        if (!accParent(f, 3)) return `mkdir: ${f}: ${m('denied')}`;
        const parts = abs(f); let n = root;
        for (let i = 0; i < parts.length; i++) {
          const last = i === parts.length - 1;
          if (!n.c[parts[i]]) { if (!last && !o.f.has('p')) return `mkdir: ${f}: ${m('nofile')}`; n.c[parts[i]] = dir({}); }
          else if (last && !o.f.has('p')) return `mkdir: ${f}: ${m('exists')}`;
          n = deref(n.c[parts[i]]);
          if (n?.t !== 'd') return `mkdir: ${f}: ${m('notdir')}`;
        }
      }
    },
    touch(a) {
      if (!a[0]) return `touch: ${m('missing')}`;
      const [p, name] = parentOf(a[0]);
      if (!p || p.t !== 'd' || !name) return `touch: ${a[0]}: ${m('nofile')}`;
      if (!accParent(a[0], 3)) return `touch: ${a[0]}: ${m('denied')}`;
      p.c[name] ??= file();
    },
    cat(a, inp) {
      if (!a.length) return inp ?? '';
      return a.map(x => { const n = node(abs(x)); return !n ? `cat: ${x}: ${m('nofile')}` : n.t === 'd' ? `cat: ${x}: ${m('isdir')}` : !acc(x, 4) ? `cat: ${x}: ${m('denied')}` : n.d.replace(/\n$/, ''); }).join('\n');
    },
    cp: a => transfer('cp', a, false),
    mv: a => transfer('mv', a, true),
    rm(a) {
      const o = parse(a), rec = o.f.has('r') || o.f.has('R');
      if (!o.files.length) return `rm: ${m('missing')}`;
      for (const f of o.files) {
        const [p, name] = parentOf(f);
        if (!p || !p.c?.[name]) { if (!o.f.has('f')) return `rm: ${f}: ${m('nofile')}`; continue; }
        if (p.c[name].t === 'd' && !rec) return `rm: ${f}: ${m('isdir')}`;
        if (!accParent(f, 3)) return `rm: ${f}: ${m('denied')}`;
        delete p.c[name];
      }
    },
    chmod(a) {
      const o = parse(a), [spec, ...files] = o.files, rec = o.f.has('R');
      if (!spec || !files.length) return `${m('usage')}: chmod [-R] MODE FILE`;
      const apply = old => {
        if (/^[0-7]{3}$/.test(spec)) return spec;
        const cur = [...old].map(Number);
        for (const part of spec.split(',')) {
          const mt = /^([ugoa]*)([-+=])([rwx]*)$/.exec(part);
          if (!mt) return null;
          const bits = [...mt[3]].reduce((t, c) => t | { r: 4, w: 2, x: 1 }[c], 0);
          for (const w of mt[1] === '' || mt[1].includes('a') ? 'ugo' : mt[1]) { const k = 'ugo'.indexOf(w); cur[k] = mt[2] === '+' ? cur[k] | bits : mt[2] === '-' ? cur[k] & ~bits : bits; }
        }
        return cur.join('');
      };
      if (apply('000') === null) return `chmod: ${m('chmodUse')}`;
      const go = (n, label) => {
        if (n.o !== undefined && n.o !== user && !isRoot()) return `chmod: ${label}: ${m('denied')}`;
        if (n.t === 'l') return;
        n.m = apply(n.m);
        if (rec && n.t === 'd') for (const k of Object.keys(n.c)) { const r = go(n.c[k], label + '/' + k); if (r) return r; }
      };
      for (const f of files) { const n = node(abs(f)); if (!n) return `chmod: ${f}: ${m('nofile')}`; const r = go(n, f); if (r) return r; }
    },
    ps(a) {
      const all = a.some(x => /^(-?aux|-ef|-e)$/.test(x));
      return all ? 'USER        PID  %CPU  %MEM COMMAND\n' + procs().map(row).join('\n') : '    PID TTY          TIME CMD\n   2201 pts/0    00:00:00 bash\n   2310 pts/0    00:00:00 ps';
    },
    pgrep: a => { const n = a.find(x => x[0] !== '-'); return n ? procs().filter(p => p.cmd.includes(n)).map(p => p.pid).join('\n') : `${m('usage')}: pgrep NAME`; },
    pkill(a) {
      const n = a.find(x => x[0] !== '-');
      if (!n) return `${m('usage')}: pkill NAME`;
      const sig = a.some(x => /^-(9|KILL)$/.test(x)) ? 9 : 15, out = [];
      for (const p of procs().filter(x => x.cmd.includes(n))) { const r = killPid(p.pid, sig); if (r) out.push(r); }
      return out.join('\n');
    },
    kill(a) {
      const sg = a.find(x => /^-/.test(x)), pids = a.filter(x => !/^-/.test(x));
      if (!pids.length || pids.some(x => !/^\d+$/.test(x))) return `${m('usage')}: kill [-9] PID`;
      const sig = sg && /^-(9|KILL|SIGKILL)$/.test(sg) ? 9 : 15;
      return pids.map(x => killPid(+x, sig)).filter(Boolean).join('\n');
    },
    top() {
      const l = procs(), top = [...l].sort((a, b) => b.cpu - a.cpu || a.pid - b.pid).slice(0, 8);
      return `top - 09:41:12 up 12 days, 3:04, 1 user, load average: ${load()}, 0.10, 0.05\nTasks: ${l.length} total\n%Cpu(s): ${Math.min(100, net.sys.extra.reduce((t, p) => t + p.cpu, 0) + 1).toFixed(1)} us\nMiB Mem: 3900.0 total, 1900.0 free, 1200.0 used\n\n    PID USER      %CPU  %MEM COMMAND\n` + top.map(p => `${String(p.pid).padStart(7)} ${p.user.padEnd(9)} ${p.cpu.toFixed(1).padStart(5)} ${p.mem.toFixed(1).padStart(5)} ${p.cmd}`).join('\n');
    },
    uptime: () => ` 09:41:12 up 12 days,  3:04,  1 user,  load average: ${load()}, ${(load() * 0.8).toFixed(2)}, ${(load() * 0.6).toFixed(2)}`,
    free: () => '               total        used        free   available\nMem:           3.8Gi       1.2Gi       1.9Gi       2.4Gi\nSwap:          2.0Gi          0B       2.0Gi',
    df: () => `Filesystem      Size  Used Avail Use% Mounted on\n/dev/sda1        20G  ${hs(used()).padStart(5)} ${hs(TOTAL - used()).padStart(5)} ${String(pct()).padStart(3)}% /`,
    du(a) {
      const o = parse(a), out = [];
      for (const p of o.files.length ? o.files : ['.']) {
        const n = node(abs(p));
        if (!n) { out.push(`du: ${p}: ${m('nofile')}`); continue; }
        if (!acc(p, 4)) { out.push(`du: ${p}: ${m('denied')}`); continue; }
        if (!o.f.has('s') && n.t === 'd') { const go = (d, path) => { for (const k of Object.keys(d.c).sort()) if (d.c[k].t === 'd') { go(d.c[k], path + '/' + k); out.push(`${hs(sizeOf(d.c[k]))}\t${path}/${k}`); } }; go(n, p.replace(/\/$/, '')); }
        out.push(`${hs(sizeOf(n))}\t${p}`);
      }
      return out.join('\n');
    },
    journalctl(a) {
      const o = parse(a.filter((x, i) => !x.startsWith('--') && !a[i - 1]?.match(/^--(since|until)$/)), 'unp'), j = net.sys.journal, unit = o.v.u?.replace('.service', '');
      if (unit && !j[unit]) return m('noUnit', unit);
      let l = unit ? j[unit] : Object.values(j).flat().sort();
      if (o.v.p) l = l.filter(x => /error|failed|emerg|crit/i.test(x));
      if (o.v.n) l = l.slice(-(+o.v.n));
      return l.length ? l.join('\n') : '-- No entries --';
    },
    crontab(a, inp) {
      const o = parse(a), s = net.sys;
      if (o.f.has('l')) return s.cron ? s.cron.replace(/\n$/, '') : `crontab: ${m('noCron', user)}`;
      if (o.f.has('r')) { s.cron = ''; return ''; }
      if (!o.files[0]) return `${m('usage')}: crontab [-l | -r] FILE`;
      let text;
      if (o.files[0] === '-') text = (inp ?? '') + '\n';
      else { const r = src('crontab', [o.files[0]], null); if (r.err) return r.err; text = r.text; }
      const bad = l => { const f = l.trim().split(/\s+/); return f.length < 6 || !f.slice(0, 5).every(x => /^[\d*\/,-]+$/.test(x)); };
      if (lines(text).some(l => l.trim() && l.trim()[0] !== '#' && bad(l))) return `crontab: ${m('badCron')}`;
      s.cron = text;
      return '';
    },
    chown: a => ownerCmd('chown', a),
    chgrp: a => ownerCmd('chgrp', a),
    id(a) {
      const n = a[0] ?? user, u = acct.users[n];
      if (!u) return `id: '${n}': ${m('noUser')}`;
      const gs = [u.g, ...Object.keys(acct.groups).filter(g => g !== u.g && acct.groups[g].members.includes(n))];
      return `uid=${u.uid}(${n}) gid=${acct.groups[u.g].gid}(${u.g}) groups=${gs.map(g => `${acct.groups[g].gid}(${g})`).join(',')}`;
    },
    groups(a) {
      const n = a[0] ?? user, u = acct.users[n];
      if (!u) return `groups: '${n}': ${m('noUser')}`;
      const gs = [u.g, ...Object.keys(acct.groups).filter(g => g !== u.g && acct.groups[g].members.includes(n))].join(' ');
      return a[0] ? `${n} : ${gs}` : gs;
    },
    useradd(a) {
      if (!isRoot()) return `useradd: ${m('denied')}`;
      const o = parse(a), n = o.files.at(-1);
      if (!n || !/^[a-z_][a-z0-9_-]*$/.test(n)) return `${m('usage')}: useradd [-m] NAME`;
      if (acct.users[n] || acct.groups[n]) return `useradd: '${n}': ${m('userExists')}`;
      const id = Math.max(1000, ...Object.values(acct.users).map(u => u.uid), ...Object.values(acct.groups).map(g => g.gid)) + 1;
      acct.users[n] = { uid: id, g: n, home: '/home/' + n }; acct.groups[n] = { gid: id, members: [] };
      if (o.f.has('m')) put('/home/' + n, null, { o: n, g: n });
      syncAcct();
    },
    groupadd(a) {
      if (!isRoot()) return `groupadd: ${m('denied')}`;
      const n = parse(a).files.at(-1);
      if (!n || !/^[a-z_][a-z0-9_-]*$/.test(n)) return `${m('usage')}: groupadd NAME`;
      if (acct.groups[n]) return `groupadd: '${n}': ${m('groupExists')}`;
      acct.groups[n] = { gid: Math.max(1000, ...Object.values(acct.groups).map(g => g.gid)) + 1, members: [] };
      syncAcct();
    },
    usermod(a) {
      if (!isRoot()) return `usermod: ${m('denied')}`;
      const o = parse(a, 'G'), n = o.files.at(-1);
      if (!o.v.G || !n) return `${m('usage')}: usermod -aG GROUP USER`;
      if (!acct.users[n]) return `usermod: '${n}': ${m('noUser')}`;
      const gs = o.v.G.split(',');
      for (const g of gs) if (!acct.groups[g]) return `usermod: '${g}': ${m('noGroup')}`;
      if (!o.f.has('a')) for (const g of Object.values(acct.groups)) g.members = g.members.filter(x => x !== n);
      for (const g of gs) if (!acct.groups[g].members.includes(n) && acct.users[n].g !== g) acct.groups[g].members.push(n);
      syncAcct();
    },
    gpasswd(a) {
      if (!isRoot()) return `gpasswd: ${m('denied')}`;
      const [op, n, g] = a; if (!/^-[ad]$/.test(op ?? '') || !n || !g) return `${m('usage')}: gpasswd -a|-d USER GROUP`;
      if (!acct.users[n]) return `gpasswd: '${n}': ${m('noUser')}`; if (!acct.groups[g]) return `gpasswd: '${g}': ${m('noGroup')}`;
      const l = acct.groups[g].members; if (op === '-d') acct.groups[g].members = l.filter(x => x !== n); else if (!l.includes(n)) l.push(n);
      syncAcct();
    },
    userdel(a) {
      if (!isRoot()) return `userdel: ${m('denied')}`;
      const o = parse(a), n = o.files.at(-1);
      if (!n) return `${m('usage')}: userdel [-r] NAME`;
      const u = acct.users[n];
      if (!u) return `userdel: '${n}': ${m('noUser')}`;
      if (n === 'root' || n === user) return `userdel: ${m('denied')}`;
      delete acct.users[n];
      for (const g of Object.values(acct.groups)) g.members = g.members.filter(x => x !== n);
      if (u.g === n && !Object.values(acct.users).some(x => x.g === n)) delete acct.groups[n];
      if (o.f.has('r')) { const [p, name] = parentOf(u.home); if (p?.c?.[name]) delete p.c[name]; }
      syncAcct();
    },
    killall(a) {
      const n = a.find(x => x[0] !== '-');
      if (!n) return `${m('usage')}: killall [-9] NAME`;
      const sig = a.some(x => /^-(9|KILL)$/.test(x)) ? 9 : 15, hit = procs().filter(x => x.cmd.split(' ')[0].split('/').pop() === n);
      if (!hit.length) return `${n}: ${m('noProc')}`;
      return hit.map(p => killPid(p.pid, sig)).filter(Boolean).join('\n');
    },
    head(a, inp) { const o = parse(a, 'n'), s = src('head', o.files, inp); return s.err ?? lines(s.text).slice(0, +o.v.n || 10).join('\n'); },
    tail(a, inp) { const o = parse(a, 'n'), s = src('tail', o.files, inp); return s.err ?? lines(s.text).slice(-(+o.v.n || 10)).join('\n'); },
    wc(a, inp) {
      const o = parse(a), s = src('wc', o.files, inp);
      if (s.err) return s.err;
      const L = lines(s.text).length, W = s.text.split(/\s+/).filter(Boolean).length, C = s.text.length;
      const pick = [o.f.has('l') && L, o.f.has('w') && W, o.f.has('c') && C].filter(x => x !== false);
      return (pick.length ? pick : [L, W, C]).join(' ') + (o.files.length === 1 ? ' ' + o.files[0] : '');
    },
    grep(a, inp) {
      const o = parse(a), [pat, ...files] = o.files;
      if (pat == null) return `${m('usage')}: grep [-i -c -n -v -r -E] PATTERN FILE`;
      const rx = o.f.has('F') ? null : regex(pat, o.f.has('E'), o.f.has('i') ? 'i' : '', o.f.has('w')), has = l => rx ? rx.test(l) : o.f.has('i') ? l.toLowerCase().includes(pat.toLowerCase()) : l.includes(pat);
      const targets = o.f.has('r') ? files.flatMap(f => (node(abs(f))?.t === 'd' ? walk(abs(f)) : [f])) : files;
      const multi = targets.length > 1 || o.f.has('r'), out = [];
      let total = 0;
      for (const f of targets.length ? targets : [null]) {
        const s = f === null ? { text: inp ?? '' } : src('grep', [f], inp), pre = multi ? f + ':' : '';
        if (s.err) { out.push(s.err); continue; }
        const hits = lines(s.text).map((l, i) => [l, i + 1]).filter(([l]) => has(l) !== o.f.has('v'));
        total += hits.length;
        if (o.f.has('c')) out.push(pre + hits.length);
        else out.push(...hits.map(([l, n]) => pre + (o.f.has('n') ? n + ':' : '') + l));
      }
      if (o.f.has('q')) { setSt(total ? 0 : 1); return ''; }
      if (!o.f.has('c') && !total && !out.length) setSt(1);
      return out.join('\n');
    },
    sort(a, inp) {
      const o = parse(a), s = src('sort', o.files, inp);
      if (s.err) return s.err;
      const cmp = (x, y) => (x < y ? -1 : x > y ? 1 : 0), l = lines(s.text);
      l.sort(o.f.has('n') ? (x, y) => parseFloat(x) - parseFloat(y) || cmp(x, y) : cmp);
      const u = o.f.has('u') ? l.filter((x, i) => x !== l[i - 1]) : l;
      return (o.f.has('r') ? u.reverse() : u).join('\n');
    },
    uniq(a, inp) {
      const o = parse(a), s = src('uniq', o.files, inp);
      if (s.err) return s.err;
      const rows = [];
      for (const l of lines(s.text)) { const last = rows.at(-1); if (last && last.l === l) last.n++; else rows.push({ l, n: 1 }); }
      return rows.map(r => (o.f.has('c') ? `${String(r.n).padStart(7)} ${r.l}` : r.l)).join('\n');
    },
    cut(a, inp) {
      const o = parse(a, 'df'), s = src('cut', o.files, inp);
      if (s.err) return s.err;
      if (!o.v.f) return `${m('usage')}: cut -d ' ' -f 1 FILE`;
      const d = o.v.d ?? '\t', idx = o.v.f.split(',').map(x => +x - 1);
      return lines(s.text).map(l => { const p = l.split(d); return idx.map(i => p[i] ?? '').join(d); }).join('\n');
    },
    find(a) {
      let start = '.', name = null, type = null;
      for (let i = 0; i < a.length; i++) { if (a[i] === '-name') name = a[++i]; else if (a[i] === '-type') type = a[++i]; else if (a[i][0] !== '-') start = a[i]; }
      if (!node(abs(start))) return `find: ${start}: ${m('nofile')}`;
      const re = name && globRe(name), out = [];
      const go = (parts, shown) => {
        const n = raw(parts) ?? node(parts);
        if ((!re || re.test(parts.at(-1) ?? '/')) && (!type || type === n.t)) out.push(shown);
        if (n.t === 'd') for (const k of Object.keys(n.c).sort()) go([...parts, k], shown.replace(/\/$/, '') + '/' + k);
      };
      go(abs(start), start);
      return out.join('\n');
    },
    sed(a, inp) {
      // s/old/new/ with any sign between the parts, and /pattern/d, which drops lines
      const o = parse(a.map(x => x === '-E' ? '-r' : x)), [expr, ...files] = o.files, x = expr || '', mt = /^s([^\w\s\\])(.*?)\1(.*?)\1([gi]*)$/.exec(x), del = /^\/(.+)\/d$/.exec(x), rx = regex(mt ? mt[2] : del?.[1] ?? '', o.f.has('r'), mt?.[4] ?? '');
      if (!mt && !del) return `${m('usage')}: sed [-i] 's/old/new/[g]' FILE   sed '/old/d' FILE`;
      const to = mt && ((...g) => mt[3].replace(/\\(\d)|\\(.)|(&)/g, (y, d, c, amp) => d ? g[+d] ?? '' : amp ? g[0] : c)), sub = l => del ? l : rx ? l.replace(rx, to) : mt[4].includes('g') ? l.split(mt[2]).join(mt[3]) : l.replace(mt[2], () => mt[3]), keep = l => !del || !(rx ? rx.test(l) : l.includes(del[1]));
      if (o.f.has('i')) {
        if (!files.length) return 'sed: no input files';
        const bad = [];
        for (const f of files) {
          const n = node(abs(f));
          if (!n || n.t !== 'f') { bad.push(`sed: ${f}: ${m('nofile')}`); continue; }
          if (!acc(f, 6)) { bad.push(`sed: ${f}: ${m('denied')}`); continue; }
          const nl = n.d.endsWith('\n'), l = lines(n.d).filter(keep).map(sub); n.d = l.join('\n') + (nl && l.length ? '\n' : '');
        }
        return bad.join('\n');
      }
      const s = src('sed', files, inp);
      return s.err ?? lines(s.text).filter(keep).map(sub).join('\n');
    },
  };

  // Processes, resources and scheduling (Chapter 4).
  const hs = n => (n >= 2 ** 30 ? (n / 2 ** 30).toFixed(1) + 'G' : n >= 2 ** 20 ? (n / 2 ** 20).toFixed(1) + 'M' : Math.max(1, Math.ceil(n / 1024)) + 'K');
  const sizeOf = n => (n.t === 'l' ? 0 : n.t === 'f' ? (n.sz ?? n.d.length) : Object.values(n.c).reduce((t, c) => t + sizeOf(c), 0));
  const TOTAL = 20 * 2 ** 30, used = () => 6.2 * 2 ** 30 + sizeOf(root), pct = () => Math.round((used() / TOTAL) * 100);
  const procs = () => {
    const s = net.sys, l = [{ pid: 1, user: 'root', cpu: 0, mem: 0.1, cmd: '/sbin/init' }, { pid: 455, user: 'root', cpu: 0, mem: 0.2, cmd: '/usr/sbin/cron -f' }];
    if (s.svc.ssh) l.push({ pid: 612, user: 'root', cpu: 0, mem: 0.3, cmd: 'sshd: /usr/sbin/sshd -D' });
    if (s.svc.nginx) l.push({ pid: 701, user: 'root', cpu: 0, mem: 0.2, cmd: 'nginx: master process /usr/sbin/nginx' }, { pid: 702, user: 'www-data', cpu: 0, mem: 0.4, cmd: 'nginx: worker process' });
    return [...l, ...s.extra, { pid: 2201, user, cpu: 0, mem: 0.1, cmd: '-bash' }].sort((a, b) => a.pid - b.pid);
  };
  const row = p => `${p.user.padEnd(9)} ${String(p.pid).padStart(5)} ${p.cpu.toFixed(1).padStart(5)} ${p.mem.toFixed(1).padStart(5)} ${p.cmd}`;
  const load = () => (0.08 + net.sys.extra.reduce((t, p) => t + p.cpu, 0) / 100).toFixed(2);
  function killPid(pid, sig) {
    const p = procs().find(x => x.pid === pid);
    if (!p) return `kill: (${pid}) - ${m('noProc')}`;
    if (pid === 1 || pid === 455 || pid === 2201 || (p.user !== user && !isRoot())) return `kill: (${pid}) - ${m('notPermitted')}`;
    if (p.guard && procs().some(x => x.pid === p.guard)) return ''; // a watchdog restarts it at once, so it survives while the watchdog lives
    if (p.stubborn && sig !== 9) return '';
    if (p.unit) { ops.killed(p.unit, sig); return ''; }
    if (p.box) { cloud.boxKilled(p.box); return ''; }
    const s = net.sys;
    if (pid === 612) s.svc.ssh = false;
    else if (pid === 701 || pid === 702) s.svc.nginx = false;
    else s.extra = s.extra.filter(x => x.pid !== pid);
    return '';
  }
  function ownerCmd(cmd, a) {
    const o = parse(a), [spec, ...files] = o.files;
    if (!spec || !files.length) return `${m('usage')}: ${cmd} [-R] ${cmd === 'chown' ? 'OWNER[:GROUP]' : 'GROUP'} FILE`;
    if (!isRoot()) return `${cmd}: ${files[0]}: ${m('denied')}`;
    const [ow, gr] = cmd === 'chown' ? spec.split(':') : [undefined, spec];
    if (ow && !acct.users[ow]) return `${cmd}: '${ow}': ${m('noUser')}`;
    if (gr && !acct.groups[gr]) return `${cmd}: '${gr}': ${m('noGroup')}`;
    const go = n => { if (ow) n.o = ow; if (gr) n.g = gr; n.o ??= user; n.g ??= user; if (o.f.has('R') && n.t === 'd') Object.values(n.c).forEach(go); };
    for (const f of files) { const n = node(abs(f)); if (!n) return `${cmd}: ${f}: ${m('nofile')}`; go(n); }
    return '';
  }
  // Runs a script file through the script interpreter. `viaBash` skips the execute-permission check.
  function execFile(p, args = [], viaBash = false) {
    const n = node(abs(p));
    if (!n) { setSt(127); return `${p}: ${m('nofile')}`; }
    if (n.t === 'd') { setSt(126); return `${p}: ${m('isdir')}`; }
    if (!acc(p, 4) || (!viaBash && (!(isRoot() ? [...n.m].some(d => d & 1) : +n.m[dg(n)] & 1) || !acc(p, 1)))) { setSt(126); return `${p}: ${m('denied')}`; }
    const r = interp.runFile(n.d, args, p);
    setSt(r.st);
    return r.out;
  }

  // Expands * and ? in unquoted arguments, like a real shell does before running the command.
  function expand(tok) {
    if (!tok.q && /^\{\d+\.\.\d+\}$/.test(tok.v)) { const [x, y] = tok.v.slice(1, -1).split('..').map(Number); return Array.from({ length: Math.abs(y - x) + 1 }, (_, i) => String(x <= y ? x + i : x - i)); }
    if (tok.q || !/[*?]/.test(tok.v)) return [tok.v];
    const i = tok.v.lastIndexOf('/'), base = i < 0 ? '' : tok.v.slice(0, i + 1), pat = tok.v.slice(i + 1), d = node(abs(base || '.'));
    if (!d || d.t !== 'd') return [tok.v];
    const hits = Object.keys(d.c).filter(k => (k[0] !== '.' || pat[0] === '.') && globRe(pat).test(k)).sort();
    return hits.length ? hits.map(k => base + k) : [tok.v];
  }
  const tokenize = line => (line.match(/(?:[^\s"'|]+|"[^"]*"|'[^']*')+|\|/g) || []).map(raw => ({ v: raw.replace(/"([^"]*)"|'([^']*)'/g, (_, x, y) => x ?? y), q: /["']/.test(raw) }));

  // Conditions for `[ ... ]` and `test`.
  function testExpr(a) {
    if (a[0] === '!') return !testExpr(a.slice(1));
    if (a.length > 3 && a.includes('-o')) { const i = a.indexOf('-o'); return testExpr(a.slice(0, i)) || testExpr(a.slice(i + 1)); }
    if (a.length > 3 && a.includes('-a')) { const i = a.indexOf('-a'); return testExpr(a.slice(0, i)) && testExpr(a.slice(i + 1)); }
    if (a.length === 0) return false;
    if (a.length === 1) return a[0] !== '';
    const num = x => (/^-?\d+$/.test(x) ? +x : NaN);
    if (a.length === 2) {
      const [op, x] = a, n = node(abs(x));
      if (op === '-z') return x === '';
      if (op === '-n') return x !== '';
      if (op === '-f') return n?.t === 'f';
      if (op === '-d') return n?.t === 'd';
      if (op === '-e') return !!n;
      if (op === '-s') return n?.t === 'f' && n.d.length > 0;
      if (op === '-r') return !!n && acc(x, 4);
      if (op === '-w') return !!n && acc(x, 2);
      if (op === '-x') return !!n && (isRoot() ? [...n.m].some(d => d & 1) : (+n.m[dg(n)] & 1) === 1);
      return false;
    }
    const [x, op, y] = a;
    if (op === '=' || op === '==') return x === y;
    if (op === '!=') return x !== y;
    const [p, q] = [num(x), num(y)];
    return { '-eq': p === q, '-ne': p !== q, '-lt': p < q, '-le': p <= q, '-gt': p > q, '-ge': p >= q }[op] ?? false;
  }
  Object.assign(commands, {
    '[': a => { if (a.at(-1) !== ']') { setSt(2); return `[: ${m('syntax')}`; } setSt(testExpr(a.slice(0, -1)) ? 0 : 1); return ''; },
    '[[': a => { if (a.at(-1) !== ']]') { setSt(2); return `[[: ${m('syntax')}`; } setSt(testExpr(a.slice(0, -1)) ? 0 : 1); return ''; },
    test: a => { setSt(testExpr(a) ? 0 : 1); return ''; },
    true: () => '',
    false: () => { setSt(1); return ''; },
    sleep: () => '',
    bash(a) {
      if (a[0] === '-c') { const r = interp.runFile(a[1] ?? '', a.slice(2), 'bash'); setSt(r.st); return r.out; }
      if (!a[0]) return `${m('usage')}: bash SCRIPT [ARGS]`;
      return execFile(a[0], a.slice(1), true);
    },
    printf(a) {
      const [f, ...r] = a;
      if (f === undefined) return `${m('usage')}: printf FORMAT [ARGS]`;
      const fmt = f.replace(/\\n/g, '\n').replace(/\\t/g, '\t'); let i = 0, out = '';
      do out += fmt.replace(/%([sd%])/g, (_, c) => (c === '%' ? '%' : r[i++] ?? (c === 'd' ? '0' : ''))); while (i < r.length && /%[sd]/.test(fmt));
      return out.replace(/\n$/, '');
    },
    seq(a) {
      const n = a.map(Number);
      if (!n.length || n.some(Number.isNaN)) return `${m('usage')}: seq [FIRST [STEP]] LAST`;
      const [x, step, y] = n.length === 1 ? [1, 1, n[0]] : n.length === 2 ? [n[0], 1, n[1]] : n;
      const out = []; for (let v = x; step > 0 ? v <= y : v >= y; v += step) { out.push(v); if (out.length > 1000) break; }
      return out.join('\n');
    },
    date(a) {
      const f = a.find(x => x[0] === '+');
      if (!f) return 'Sun Dec 13 13:05:00 EST 2026';
      return f.slice(1).replace(/%([YmdHMSFTs])/g, (_, c) => ({ Y: '2026', m: '12', d: '13', H: '13', M: '05', S: '00', F: '2026-12-13', T: '13:05:00', s: '1797185100' })[c]);
    },
    basename: a => (a[0] ?? '').replace(/\/+$/, '').split('/').pop().replace(a[1] && (a[0] ?? '').endsWith(a[1]) ? new RegExp(a[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') : /$^/, ''),
    dirname: a => { const p = (a[0] ?? '').replace(/\/+$/, '').split('/'); p.pop(); return p.join('/') || (a[0]?.startsWith('/') ? '/' : '.'); },
  });
  commands.sh = commands.bash;

  // Runs one simple command line (pipes and redirects included) and reports its exit status.
  function runPipe(line, outer) {
    let toks = tokenize(line);
    if (!toks.length) return '';
    toks = toks.flatMap(t => { const mt = !t.q && /^(\d?>>?|&>|<)([^>].*)$/.exec(t.v); return mt && mt[2] !== '&1' ? [{ v: mt[1], q: false }, { v: mt[2], q: false }] : [t]; });
    const segs = [[]];
    for (const t of toks) (t.v === '|' && !t.q ? segs.push([]) : segs.at(-1).push(t));
    let out = null;
    for (let k = 0; k < segs.length; k++) {
      const seg = segs[k], last = k === segs.length - 1;
      let outR = null, inF = null, errNull = false, args = [];
      for (let j = 0; j < seg.length; j++) {
        const t = seg[j];
        if (!t.q) {
          if (last && ['>', '>>', '1>', '1>>', '&>'].includes(t.v)) { outR = { app: t.v.endsWith('>>'), to: seg[++j]?.v }; continue; }
          if (t.v === '<' && k === 0) { inF = seg[++j]?.v; continue; }
          if (/^2>>?$/.test(t.v)) { errNull = true; j++; continue; }
          if (t.v === '2>&1') continue;
        }
        args.push(t);
      }
      const isSudo = args[0]?.v === 'sudo';
      if (isSudo) args = args.slice(1);
      sudoed = outer || isSudo;
      if (!args.length) return k ? `${m('usage')}: COMMAND | COMMAND` : `${m('usage')}: sudo COMMAND`;
      const [cmd, ...rest] = args;
      let inp = out;
      if (inF !== null) {
        if (!inF) return m('redirect');
        const r = src('cat', [inF], null);
        if (r.err) { setSt(1); return r.err; }
        inp = r.text;
      }
      st = 0; stSet = false;
      const f = commands[cmd.v] ?? (cmd.v.includes('/') ? a => execFile(cmd.v, a) : null);
      if (!f) unk.push({ i: hist.length, cmd: cmd.v }); // remembered for checks: which command lines named a command that does not exist
      out = (f ? f(rest.flatMap(expand), inp) : `${cmd.v}: ${m('notfound')}`) ?? '';
      if (f && typeof out === 'string' && out.startsWith(cmd.v + ': ') && !(stSet && st === 0) && cmd.v !== 'echo' && cmd.v !== 'printf') errs.push({ i: hist.length, cmd: cmd.v }); // a command that failed (the shell's error lines start with the command name)
      if (!stSet) {
        if (!f) st = 127;
        else if (typeof out === 'string' && out.startsWith(cmd.v + ': ')) st = cmd.v === 'ls' ? 2 : 1;
        else if (cmd.v === 'systemctl' && rest[0]?.v === 'is-active' && out !== 'active') st = 3;
      }
      if (errNull && st && out.startsWith(cmd.v + ': ')) out = '';
      if (outR) {
        const target = outR.to;
        if (!target) return m('redirect');
        if (target === '/dev/null') return '';
        const [p, name] = parentOf(target);
        if (!p || p.t !== 'd' || !name) { st = 1; return `${target}: ${m('nofile')}`; }
        const old = p.c[name];
        if (old?.t === 'l') { // writing through a link changes the file it points to
          const tg = node(old.to);
          if (tg?.t !== 'f') { st = 1; return `${target}: ${m(tg ? 'isdir' : 'nofile')}`; }
          if (!acc(target, 2)) { st = 1; return `${target}: ${m('denied')}`; }
          tg.d = (outR.app ? tg.d : '') + out + '\n';
          return '';
        }
        if (old ? !acc(target, 2) : !accParent(target, 3)) { st = 1; return `${target}: ${m('denied')}`; }
        p.c[name] = Object.assign(file((outR.app && old ? old.d : '') + out + '\n', old ? old.m : '644'), old?.o !== undefined ? { o: old.o, g: old.g } : {});
        return '';
      }
    }
    return out;
  }

  const base = () => ({ HOME: '/home/' + user, USER: user, PWD: cwd, HOSTNAME: 'net-lab', SHELL: '/bin/bash' });
  const interp = createInterp({
    tok: tokenize,
    glob: t => expand(t),
    base,
    simple(text) { const o = sudoed; try { const out = runPipe(text, o); return { out, st }; } finally { sudoed = o; } },
  });

  function run(line, nested = false) {
    const outer = sudoed;
    if (!nested) hist.push(line);
    try { return interp.runLine(line).out; } finally { sudoed = outer; }
  }

  const read = p => { const n = node(abs(p)); return n && n.t === 'f' ? n.d : null; };
  const write = (p, d) => { const parts = abs(p), name = parts.pop(); let n = root; for (const s of parts) { n.c[s] ??= dir({}); n = deref(n.c[s]); if (n?.t !== 'd') return; } if (!name) return; const old = n.c[name]; if (old?.t === 'l' && node(old.to)?.t === 'f') node(old.to).d = d; else n.c[name] = file(d); };

  // Remote access and packages (Chapter 5). The remote servers live in `sys.remote` as flat file tables.
  const REPO = { tree: 'displays directory contents in a tree-like format', htop: 'interactive process viewer', nmap: 'network exploration tool and security scanner', tcpdump: 'command-line network traffic analyzer', fail2ban: 'bans hosts that cause multiple authentication errors', git: 'fast version control system', unzip: 'de-archiver for .zip files', 'net-tools': 'classic networking tools', ufw: 'program for managing a firewall', certbot: 'automatically configure HTTPS using Let\'s Encrypt', 'python3-certbot-nginx': 'Nginx plugin for Certbot', 'unattended-upgrades': 'automatic installation of security upgrades', prometheus: 'monitoring system and time series database', 'prometheus-node-exporter': 'Prometheus exporter for machine metrics', grafana: 'dashboards for metrics', ansible: 'configuration management and automation', restic: 'fast, encrypted, incremental backups', auditd: 'user space tools for security auditing', 'libpam-google-authenticator': 'two-step verification for PAM' };
  const SERVICES = { fail2ban: 'fail2ban', 'unattended-upgrades': 'unattended-upgrades', prometheus: 'prometheus', 'prometheus-node-exporter': 'prometheus-node-exporter', grafana: 'grafana-server', auditd: 'auditd' }; // packages that start a service as soon as they are installed
  const GATED = { tree: 'tree', nmap: 'nmap' };
  const has = p => net.sys.apt.installed.includes(p);
  const cfgOf = () => {
    const out = {}; let cur = null;
    for (const l of (read('~/.ssh/config') ?? '').split('\n')) {
      const h = l.match(/^\s*Host\s+(\S+)/i);
      if (h) { cur = out[h[1]] = {}; continue; }
      const k = l.match(/^\s*(HostName|User|ProxyJump)\s+(\S+)/i);
      if (k && cur) cur[k[1].toLowerCase()] = k[2];
    }
    return out;
  };
  // 'deploy@web', 'web' or 'web01' -> { u, h, r } where r is the remote machine (or undefined).
  const target = spec => {
    let u, h = spec, jump;
    if (spec.includes('@')) [u, h] = spec.split('@');
    const c = cfgOf()[h];
    if (c) { h = c.hostname ?? h; u ??= c.user; jump = c.proxyjump; }
    u ??= user;
    return { u, h, jump, r: Object.values(net.sys.remote).find(r => r.name === h || r.ip === h) };
  };
  // Returns an error text, or '' when the login would succeed.
  const login = (t, idf) => {
    if (t.r?.cloud) return cloud.login(t, idf);
    if (admin.blocked(t)) return m('sshTimeout', t.h);
    if (!t.r) return /^\d+\.\d+\.\d+\.\d+$/.test(t.h) ? m('sshTimeout', t.h) : `ssh: ${m('sshHost', t.h)}`;
    const pub = read('~/.ssh/id_ed25519.pub');
    if (!pub || !t.r.users.includes(t.u) || !t.r.keys.includes(pub.trim())) return `${t.u}@${t.h}: ${m('sshDenied')}`;
    return '';
  };
  const rhome = '/home/deploy';
  const rpath = p => (!p || p === '.' || p === '~' ? rhome : p.startsWith('~/') ? rhome + p.slice(1) : p.startsWith('/') ? p : rhome + '/' + p).replace(/\/+$/, '') || '/';
  const rIsDir = (r, p) => r.dirs.includes(p) || p === '/' || p === rhome || Object.keys(r.files).some(f => f.startsWith(p + '/'));
  const rkids = (r, p) => [...new Set([...Object.keys(r.files), ...r.dirs].filter(f => f.startsWith(p + '/') && f.length > p.length + 1).map(f => f.slice(p.length + 1).split('/')[0]))].sort();
  function remoteExec(r, argv) {
    const [c, ...a] = argv;
    if (c === 'hostname') return r.name;
    if (c === 'whoami') return r.cloud ? 'ubuntu' : 'deploy';
    if (c === 'uptime') return ` 11:42:10 up ${r.up}, 1 user, load average: 0.02, 0.03, 0.00`;
    if (c === 'df') return 'Filesystem      Size  Used Avail Use% Mounted on\n/dev/sda1        40G   11G   27G  29% /';
    if (c === 'systemctl' && a[0] === 'is-active') return r.svc[a[1]?.replace('.service', '')] ?? 'inactive';
    if (c === 'ls') {
      const p = rpath(a.find(x => x[0] !== '-')), long = a.some(x => /^-.*l/.test(x));
      if (r.files[p] !== undefined) return p;
      if (!rIsDir(r, p)) return `ls: ${p}: ${m('nofile')}`;
      return rkids(r, p).join(long ? '\n' : '  ');
    }
    if (c === 'cat') {
      const p = rpath(a[0]);
      return r.files[p] !== undefined ? r.files[p].replace(/\n$/, '') : `cat: ${a[0] ?? ''}: ${m('nofile')}`;
    }
    return `bash: ${c}: ${m('notfound')}`;
  }
  // Pulls the options that take a value (-i KEY, -o OPT, -p PORT) out of an ssh or scp command line.
  const sshOpts = (a, wholeLine = false) => {
    const o = { id: null, jump: null, tunnel: null, bg: false, rest: [] };
    for (let i = 0; i < a.length; i++) {
      if (o.rest.length && !wholeLine) { o.rest.push(...a.slice(i)); break; } // everything after the host belongs to the remote command
      if (a[i] === '-i') o.id = a[++i]; else if (a[i] === '-J') o.jump = a[++i]; else if (a[i] === '-L') o.tunnel = a[++i]; else if (a[i] === '-o' || a[i] === '-p') i++;
      else if (a[i][0] === '-' && a[i].length > 1) { if (/^-[fNT]+$/.test(a[i]) && a[i].includes('f')) o.bg = true; } else o.rest.push(a[i]);
    }
    return o;
  };
  const isRemote = s => /^[^/\s]+:/.test(s) && !s.startsWith('~') && !s.startsWith('.');
  Object.assign(commands, {
    'ssh-keygen'() {
      const [p, name] = [node(abs('~/.ssh')), 'id_ed25519'];
      if (p?.c[name]) return `~/.ssh/${name} ${m('keyExists')}`;
      const h = node(abs('~')); h.c['.ssh'] ??= dir({});
      h.c['.ssh'].m = '700';
      h.c['.ssh'].c[name] = file('-----BEGIN OPENSSH PRIVATE KEY-----\n' + btoa(user + '-lab-private-key') + '\n-----END OPENSSH PRIVATE KEY-----\n', '600');
      h.c['.ssh'].c[name + '.pub'] = file(pubKey(user) + '\n');
      return `Generating public/private ed25519 key pair.\n${m('keySaved')} ~/.ssh/${name}\n${m('pubSaved')} ~/.ssh/${name}.pub`;
    },
    'ssh-copy-id'(a) {
      const spec = a.find(x => x[0] !== '-');
      if (!spec) return `${m('usage')}: ssh-copy-id user@host`;
      const pub = read('~/.ssh/id_ed25519.pub');
      if (!pub) return m('sshNoKey');
      const t = target(spec);
      if (!t.r) return `ssh: ${m('sshHost', t.h)}`;
      if (!t.r.users.includes(t.u)) return `${t.u}@${t.h}: ${m('sshDenied')}`;
      if (t.r.keys.includes(pub.trim())) return m('keySkipped');
      t.r.keys.push(pub.trim());
      return `${m('keysAdded')}: 1\n\nssh ${t.u}@${t.h}`;
    },
    ssh(a) {
      const { id, rest, jump, tunnel, bg } = sshOpts(a);
      if (!rest.length) return `${m('usage')}: ssh user@host [command]`;
      const t = target(rest[0]); if (jump) t.jump = jump;
      const err = login(t, id);
      if (err) return err;
      if (tunnel) return admin.tunnel(tunnel, t, bg);
      if (rest.length > 1 && t.r.full) return admin.remoteFull(t.r, rest.slice(1), t.u);
      if (rest.length === 1) return `${m('sshWelcome')} ${t.r.name}\n${m('sshOneShot')}`;
      return remoteExec(t.r, rest.slice(1).filter(x => x[0] !== '-'));
    },
    scp(a) {
      const { id, jump, rest: p } = sshOpts(a, true);
      if (p.length < 2) return `${m('usage')}: scp SOURCE DESTINATION`;
      const [from, to] = [p[0], p.at(-1)];
      const up = isRemote(to) && !isRemote(from), down = isRemote(from) && !isRemote(to);
      if (!up && !down) return `${m('usage')}: scp SOURCE user@host:PATH`;
      const spec = (up ? to : from).split(':'), t = target(spec[0]); if (jump) t.jump = jump;
      const err = login(t, id);
      if (err) return err;
      const rp = rpath(spec.slice(1).join(':'));
      if (up) {
        const sn = node(abs(from));
        if (!sn || sn.t !== 'f') return `scp: ${from}: ${m('nofile')}`;
        if (!acc(from, 4)) return `scp: ${from}: ${m('denied')}`;
        const name = abs(from).at(-1), dest = /\/$/.test(spec.slice(1).join(':')) || rIsDir(t.r, rp) ? rp + '/' + name : rp;
        t.r.files[dest] = sn.d;
        return `${name}    100%   ${sn.d.length}B`;
      }
      const data = t.r.files[rp];
      if (data === undefined) return `scp: ${rp}: ${m('nofile')}`;
      const dn = node(abs(to)), name = rp.split('/').at(-1);
      const out = dn?.t === 'd' ? to.replace(/\/$/, '') + '/' + name : to;
      if (dn?.t !== 'd' && !parentOf(out)[0]) return `scp: ${to}: ${m('nofile')}`;
      write(out, data);
      return `${name}    100%   ${data.length}B`;
    },
    wget(a) {
      const url = a.find(x => x[0] !== '-');
      if (!url) return `${m('usage')}: wget URL`;
      const r = net.http(url);
      if (r.err) return r.err.replace('curl', 'wget');
      if (r.code !== 200) return `wget: ${m('wget404')}`;
      const name = (/\/([^/]+)$/.exec(url.replace(/^https?:\/\/[^/]+/, ''))?.[1]) || 'index.html';
      write(name, r.body);
      return `${m('saved')}: ${name}`;
    },
    which(a) {
      const c = a[0];
      if (!c) return `${m('usage')}: which COMMAND`;
      if (GATED[c]) return has(GATED[c]) ? '/usr/bin/' + c : '';
      return commands[c] ? '/usr/bin/' + c : '';
    },
    apt(a) {
      const [verb, ...r] = a, pk = r.filter(x => x[0] !== '-'), s = net.sys.apt;
      if (['update', 'install', 'remove', 'upgrade'].includes(verb) && !isRoot()) return m('aptRoot');
      if (verb === 'update') { s.updated = true; return 'Hit:1 http://deb.example.org stable InRelease\nReading package lists... Done'; }
      if (verb === 'upgrade') { const n = s.updated ? net.sys.pending : 0; net.sys.pending -= n; return `Reading package lists... Done\n${n} upgraded, 0 newly installed, 0 to remove.`; }
      if (verb === 'install' || verb === 'remove') {
        if (!pk.length) return `${m('usage')}: apt ${verb} PACKAGE`;
        const out = [];
        for (const p of pk) {
          if (verb === 'install') {
            if (has(p)) { out.push(`${p} ${m('aptNewest')}`); continue; }
            if (!REPO[p]) { out.push(m('aptNoPkg', p)); break; }
            if (!s.updated) { out.push(m('aptStale', p)); break; }
            s.installed.push(p); out.push(`Setting up ${p} ...`);
            if (SERVICES[p]) ops.installed(SERVICES[p]);
          } else {
            if (!has(p)) { out.push(m('aptNotInst', p)); continue; }
            s.installed = s.installed.filter(x => x !== p); if (SERVICES[p]) ops.removed(SERVICES[p]); out.push(`Removing ${p} ...`);
          }
        }
        return out.join('\n');
      }
      if (verb === 'search') return Object.entries(REPO).filter(([n, d]) => !pk[0] || n.includes(pk[0]) || d.includes(pk[0])).map(([n, d]) => `${n}/stable 1.0 amd64\n  ${d}`).join('\n\n');
      if (verb === 'list' && r.includes('--installed')) return 'Listing... Done\n' + [...s.installed].sort().map(p => `${p}/stable,now 1.0 amd64 [installed]`).join('\n');
      if (verb === 'list' && r.includes('--upgradable')) return `Listing... Done\n${net.sys.pending} packages can be upgraded.`;
      return `${m('try')}: apt update   or   apt install tree`;
    },
    dpkg(a) {
      if (a[0] !== '-l') return `${m('try')}: dpkg -l`;
      return 'Desired=Unknown/Install/Remove/Purge/Hold\nName           Version   Description\n' + [...net.sys.apt.installed].sort().map(p => `ii  ${p.padEnd(14)} 1.0       ${REPO[p] ?? 'system package'}`).join('\n');
    },
    tree(a) {
      if (!has('tree')) return `tree: ${m('notfound')}`;
      const p = a[0] || '.', n = node(abs(p));
      if (!n) return `tree: ${p}: ${m('nofile')}`;
      let d = 0, f = 0;
      const go = (nd, pre) => Object.keys(nd.c ?? {}).filter(k => k[0] !== '.').sort().flatMap((k, i, all) => {
        const c = nd.c[k], last = i === all.length - 1, line = pre + (last ? '└── ' : '├── ') + k + (c.t === 'l' ? ' -> ' + c.tx : '');
        if (c.t === 'd') { d++; return [line, ...go(c, pre + (last ? '    ' : '│   '))]; }
        f++; return [line];
      });
      const body = n.t === 'd' ? go(n, '') : [];
      return [p, ...body, '', `${d} directories, ${f} files`].join('\n');
    },
    nmap(a) {
      if (!has('nmap')) return `nmap: ${m('notfound')}`;
      const h = a.find(x => x[0] !== '-');
      if (!h) return `${m('usage')}: nmap HOST`;
      const SV = { 22: 'ssh', 80: 'http', 443: 'https', 5432: 'postgresql' };
      const t = target(h);
      const ports = t.r ? t.r.ports : [...commands.ss([]).matchAll(/tcp\s+LISTEN\s+0\.0\.0\.0:(\d+)/g)].map(x => +x[1]);
      if (!t.r && !['localhost', '127.0.0.1'].includes(h)) return `nmap: ${m('sshHost', h)}`;
      return `Starting Nmap 7.94\nPORT      STATE SERVICE\n${ports.map(p => `${(p + '/tcp').padEnd(9)} open  ${SV[p] ?? 'unknown'}`).join('\n')}\n\nNmap done: 1 IP address (1 host up)`;
    },
  });
  const net = createNet({ read, write, files: p => walk(abs(p)), isRoot });
  Object.assign(commands, net.commands);
  const shared = { sys: net.sys, read, write, node, raw, abs, acc, accParent, isRoot, setSt, users: () => acct.users, base: { ...net.commands, df: commands.df, ps: commands.ps }, target, login, rpath, has, tokenize, user: () => user, cwd: () => cwd, isAdmin: u => u === 'root' || !!acct.groups.sudo?.members.includes(u) };
  const ops = createOps(shared), cloud = createCloud({ ...shared, ensure: ops.ensure }), admin = createAdmin({ ...shared, ensure: ops.ensure });
  Object.assign(net.hooks, admin.hooks); ops.onStart(admin.onStart);
  Object.assign(commands, ops.commands, cloud.commands, admin.commands);
  // For checks: runs a command line on a copy of the lab and restores everything afterwards. Returns { out, st }.
  function execCheck(line, probe) {
    const snap = { root: structuredClone(root), acct: structuredClone(acct), sys: structuredClone(net.sys), cwd, hist: [...hist], unk: [...unk], errs: [...errs], sudoed, g: structuredClone(interp.global) };
    try { const out = run(line, true); return { out, st: interp.global.st, probe: probe?.(net.sys) }; }
    finally {
      root = snap.root; acct = snap.acct; cwd = snap.cwd; hist = snap.hist; unk = snap.unk; errs = snap.errs; sudoed = snap.sudoed;
      for (const k of Object.keys(net.sys)) delete net.sys[k];
      Object.assign(net.sys, snap.sys); Object.assign(interp.global, snap.g);
    }
  }
  reset();
  // `view` is what lesson checks can see.
  return { run, reset, setUser: n => { user = n; }, commandNames: () => Object.keys(commands), view: { get disk() { return pct(); }, access: (p, c) => { const t = sudoed; sudoed = false; const r = acc(p, { r: 4, w: 2, x: 1 }[c]); sudoed = t; return r; }, get acct() { return acct; }, get cwd() { return cwd; }, get user() { return user; }, get home() { return '/home/' + user; }, node: p => node(abs(p)), link: p => { const n = raw(abs(p)); return n?.t === 'l' ? '/' + n.to.join('/') : null; }, read, sys: net.sys, ran: re => hist.some(c => re.test(c)), get history() { return [...hist]; }, get unknown() { return unk.map(u => ({ ...u })); }, get errors() { return errs.map(u => ({ ...u })); }, exec: execCheck } };
}

// Simulated shell: an in-memory filesystem, a tokenizer with pipes, redirects and wildcards, and a command table.
// To add a command, add a function to `commands`. It receives (args, input) and returns output text;
// `input` is the previous command's output when used in a pipeline, otherwise null.
import { createNet } from './netsim.js';
import { m } from './messages.js';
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
  let root, cwd, hist, acct, user = 'student', sudoed = false;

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
    for (const s of parts) { n.c[s] ??= dir({}); n = n.c[s]; }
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
    hist = [];
    sudoed = false;
    net.reset();
    net.sys.extra = [{ pid: 3100, user, cpu: 0.1, mem: 0.1, cmd: '/usr/bin/sleep-worker --idle' }];
    setup?.({ sys: net.sys, write, put, acct, user, sync: syncAcct });
  }

  const abs = p => {
    let a = p.startsWith('/') ? [] : cwd.split('/').filter(Boolean);
    if (p.startsWith('~')) { a = ['home', user]; p = p.slice(1); }
    for (const s of p.split('/')) { if (!s || s === '.') continue; s === '..' ? a.pop() : a.push(s); }
    return a;
  };
  const node = a => { let n = root; for (const s of a) { if (!n || n.t !== 'd') return null; n = n.c[s]; } return n || null; };
  const parentOf = p => { const a = abs(p), name = a.pop(); return [node(a), name]; };
  const mode = n => (n.t === 'd' ? 'd' : '-') + [...n.m].map(d => (d & 4 ? 'r' : '-') + (d & 2 ? 'w' : '-') + (d & 1 ? 'x' : '-')).join('');
  const lines = s => (s === '' ? [] : s.replace(/\n$/, '').split('\n'));
  const walk = parts => { const n = node(parts); if (!n) return []; if (n.t === 'f') return ['/' + parts.join('/')]; return Object.keys(n.c).sort().flatMap(k => walk([...parts, k])); };
  const globRe = p => new RegExp('^' + p.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$');

  // Permission model. Only nodes with an owner (`o`) are enforced; older seeded files stay open so earlier chapters keep working.
  const member = g => g === user || !!acct.groups[g]?.members.includes(user);
  const isRoot = () => sudoed || user === 'root';
  const dg = n => (n.o === undefined || n.o === user ? 0 : member(n.g) ? 1 : 2);
  const can = (n, bit) => !n || n.o === undefined || isRoot() || (+n.m[dg(n)] & bit) === bit;
  const acc = (p, bit) => { let n = root; for (const s of abs(p)) { if (!can(n, 1)) return false; n = n.c?.[s]; if (!n) return true; } return can(n, bit); };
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
      dp.c[dname] = move ? sn : structuredClone(sn);
      if (move) { const [sp, sname] = parentOf(s); if (!(sp === dp && sname === dname)) delete sp.c[sname]; }
    }
    return '';
  }

  const commands = {
    pwd: () => cwd,
    whoami: () => user,
    hostname: () => 'net-lab',
    clear: () => CLEAR,
    echo: a => a.join(' '),
    help: () => `${m('cmds')}: pwd ls cd mkdir touch cat echo cp mv rm chmod chown chgrp id groups useradd groupadd usermod ps pgrep pkill kill top uptime free df du journalctl crontab head tail wc grep sort uniq cut find sed sudo whoami hostname ip ping nslookup nc curl ss systemctl ufw clear help\n${m('redir')}`,

    ls(a) {
      const o = parse(a), paths = o.files.length ? o.files : ['.'], long = o.f.has('l');
      const row = (k, c) => `${mode(c)} 1 ${(c.o ?? user).padEnd(8)} ${(c.g ?? user).padEnd(8)} ${String(c.t === 'f' ? Math.round(c.sz ?? c.d.length) : 4096).padStart(5)} Dec 11 ${k}`;
      const show = n => { const names = Object.keys(n.c).filter(k => o.f.has('a') || k[0] !== '.').sort(); return long ? names.map(k => row(k, n.c[k])).join('\n') : names.join('  '); };
      return paths.map(p => {
        const n = node(abs(p));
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
          n = n.c[parts[i]];
          if (n.t !== 'd') return `mkdir: ${f}: ${m('notdir')}`;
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
      const o = parse(a, 'un'), j = net.sys.journal, unit = o.v.u?.replace('.service', '');
      if (unit && !j[unit]) return m('noUnit', unit);
      let l = unit ? j[unit] : Object.values(j).flat().sort();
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
      if (pat == null) return `${m('usage')}: grep [-i -c -n -v -r] PATTERN FILE`;
      const has = o.f.has('i') ? l => l.toLowerCase().includes(pat.toLowerCase()) : l => l.includes(pat);
      const targets = o.f.has('r') ? files.flatMap(f => (node(abs(f))?.t === 'd' ? walk(abs(f)) : [f])) : files;
      const multi = targets.length > 1 || o.f.has('r'), out = [];
      for (const f of targets.length ? targets : [null]) {
        const s = f === null ? { text: inp ?? '' } : src('grep', [f], inp), pre = multi ? f + ':' : '';
        if (s.err) { out.push(s.err); continue; }
        const hits = lines(s.text).map((l, i) => [l, i + 1]).filter(([l]) => has(l) !== o.f.has('v'));
        if (o.f.has('c')) out.push(pre + hits.length);
        else out.push(...hits.map(([l, n]) => pre + (o.f.has('n') ? n + ':' : '') + l));
      }
      return out.join('\n');
    },
    sort(a, inp) {
      const o = parse(a), s = src('sort', o.files, inp);
      if (s.err) return s.err;
      const cmp = (x, y) => (x < y ? -1 : x > y ? 1 : 0), l = lines(s.text);
      l.sort(o.f.has('n') ? (x, y) => parseFloat(x) - parseFloat(y) || cmp(x, y) : cmp);
      return (o.f.has('r') ? l.reverse() : l).join('\n');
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
        const n = node(parts);
        if ((!re || re.test(parts.at(-1) ?? '/')) && (!type || (type === 'f') === (n.t === 'f'))) out.push(shown);
        if (n.t === 'd') for (const k of Object.keys(n.c).sort()) go([...parts, k], shown.replace(/\/$/, '') + '/' + k);
      };
      go(abs(start), start);
      return out.join('\n');
    },
    sed(a, inp) {
      const o = parse(a), [expr, ...files] = o.files, mt = /^s\/(.*?)\/(.*?)\/(g?)$/.exec(expr || '');
      if (!mt) return `${m('usage')}: sed [-i] 's/old/new/[g]' FILE`;
      const sub = l => (mt[3] ? l.split(mt[1]).join(mt[2]) : l.replace(mt[1], () => mt[2]));
      if (o.f.has('i')) {
        const n = files[0] && node(abs(files[0]));
        if (!n || n.t !== 'f') return `sed: ${files[0] || ''}: ${m('nofile')}`;
        if (!acc(files[0], 6)) return `sed: ${files[0]}: ${m('denied')}`;
        const nl = n.d.endsWith('\n');
        n.d = lines(n.d).map(sub).join('\n') + (nl ? '\n' : '');
        return '';
      }
      const s = src('sed', files, inp);
      return s.err ?? lines(s.text).map(sub).join('\n');
    },
  };

  // Processes, resources and scheduling (Chapter 4).
  const hs = n => (n >= 2 ** 30 ? (n / 2 ** 30).toFixed(1) + 'G' : n >= 2 ** 20 ? (n / 2 ** 20).toFixed(1) + 'M' : Math.max(1, Math.ceil(n / 1024)) + 'K');
  const sizeOf = n => (n.t === 'f' ? (n.sz ?? n.d.length) : Object.values(n.c).reduce((t, c) => t + sizeOf(c), 0));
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
    if (p.stubborn && sig !== 9) return '';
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
  // Runs a script file line by line, if its execute permission is set.
  function execFile(p) {
    const n = node(abs(p));
    if (!n) return `${p}: ${m('nofile')}`;
    if (n.t === 'd') return `${p}: ${m('isdir')}`;
    if (!(isRoot() ? [...n.m].some(d => d & 1) : +n.m[dg(n)] & 1) || !acc(p, 1)) return `${p}: ${m('denied')}`;
    return lines(n.d).filter(l => l.trim() && l[0] !== '#').map(l => run(l, true)).join('\n');
  }

  // Expands * and ? in unquoted arguments, like a real shell does before running the command.
  function expand(tok) {
    if (tok.q || !/[*?]/.test(tok.v)) return [tok.v];
    const i = tok.v.lastIndexOf('/'), base = i < 0 ? '' : tok.v.slice(0, i + 1), pat = tok.v.slice(i + 1), d = node(abs(base || '.'));
    if (!d || d.t !== 'd') return [tok.v];
    const hits = Object.keys(d.c).filter(k => (k[0] !== '.' || pat[0] === '.') && globRe(pat).test(k)).sort();
    return hits.length ? hits.map(k => base + k) : [tok.v];
  }
  const tokenize = line => (line.match(/(?:[^\s"'|]+|"[^"]*"|'[^']*')+|\|/g) || []).map(raw => ({ v: raw.replace(/"([^"]*)"|'([^']*)'/g, (_, x, y) => x ?? y), q: /["']/.test(raw) }));

  function run(line, nested = false) {
    const outer = sudoed;
    if (!nested) hist.push(line);
    try { return runLine(line, outer); } finally { sudoed = outer; }
  }
  function runLine(line, outer) {
    const toks = tokenize(line);
    if (!toks.length) return '';
    const segs = [[]];
    for (const t of toks) (t.v === '|' && !t.q ? segs.push([]) : segs.at(-1).push(t));
    let out = null;
    for (let k = 0; k < segs.length; k++) {
      let seg = segs[k];
      const isSudo = seg[0]?.v === 'sudo';
      if (isSudo) seg = seg.slice(1);
      sudoed = outer || isSudo;
      if (!seg.length) return k ? `${m('usage')}: COMMAND | COMMAND` : `${m('usage')}: sudo COMMAND`;
      const ri = k === segs.length - 1 ? seg.findIndex(t => !t.q && (t.v === '>' || t.v === '>>')) : -1;
      const [cmd, ...rest] = ri < 0 ? seg : seg.slice(0, ri);
      const f = commands[cmd.v] ?? (cmd.v.includes('/') ? () => execFile(cmd.v) : null);
      out = (f ? f(rest.flatMap(expand), out) : `${cmd.v}: ${m('notfound')}`) ?? '';
      if (ri >= 0) {
        const target = seg[ri + 1]?.v;
        if (!target) return m('redirect');
        const [p, name] = parentOf(target);
        if (!p || p.t !== 'd' || !name) return `${target}: ${m('nofile')}`;
        const old = p.c[name];
        if (old ? !acc(target, 2) : !accParent(target, 3)) return `${target}: ${m('denied')}`;
        p.c[name] = Object.assign(file((seg[ri].v === '>>' && old ? old.d : '') + out + '\n', old ? old.m : '644'), old?.o !== undefined ? { o: old.o, g: old.g } : {});
        return '';
      }
    }
    return out;
  }

  const read = p => { const n = node(abs(p)); return n && n.t === 'f' ? n.d : null; };
  const write = (p, d) => { const parts = abs(p), name = parts.pop(); let n = root; for (const s of parts) { n.c[s] ??= dir({}); n = n.c[s]; } if (n.t === 'd' && name) n.c[name] = file(d); };
  const net = createNet({ read, write, files: p => walk(abs(p)) });
  Object.assign(commands, net.commands);
  reset();
  // `view` is what lesson checks can see.
  return { run, reset, setUser: n => { user = n; }, view: { get disk() { return pct(); }, access: (p, c) => { const t = sudoed; sudoed = false; const r = acc(p, { r: 4, w: 2, x: 1 }[c]); sudoed = t; return r; }, get acct() { return acct; }, get cwd() { return cwd; }, get user() { return user; }, get home() { return '/home/' + user; }, node: p => node(abs(p)), read, sys: net.sys, ran: re => hist.some(c => re.test(c)) } };
}

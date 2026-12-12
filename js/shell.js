// Simulated shell: an in-memory filesystem plus a table of commands.
// To add a command, add one function to `commands` (it receives an args array and returns output text).
const dir = c => ({ t: 'd', c, m: '755' });
const file = (d = '', m = '644') => ({ t: 'f', d, m });
import { createNet } from './netsim.js';
import { m } from './messages.js';
export const CLEAR = '\f'; // returned by `clear`; the terminal wipes its screen when it sees this

const AUTH_LOG = [
  'Dec 11 08:00:02 sshd[612]: Server listening on 0.0.0.0 port 22',
  'Dec 11 09:14:31 sshd[801]: Failed password for root from 203.0.113.45 port 52114 ssh2',
  'Dec 11 09:14:35 sshd[801]: Failed password for root from 203.0.113.45 port 52118 ssh2',
  'Dec 11 09:20:07 sshd[844]: Accepted publickey for student from 192.168.1.20 port 50211',
  'Dec 11 09:41:12 sshd[912]: Failed password for admin from 203.0.113.45 port 52301 ssh2',
].join('\n') + '\n';

export function createShell() {
  let root, cwd, hist, user = 'student';

  function reset(setup) {
    root = dir({
      home: dir({ [user]: dir({ 'readme.txt': file('Welcome to the lab.\n'), 'secret.txt': file('api-key=abc123\n') }) }),
      var: dir({ log: dir({ syslog: file('Dec 11 08:00:01 net-lab systemd: Started OpenBSD Secure Shell server.\n'), 'auth.log': file(AUTH_LOG) }) }),
      etc: dir({ hostname: file('net-lab\n'), hosts: file('127.0.0.1 localhost\n192.168.1.1 gateway\n'), 'resolv.conf': file('nameserver 192.168.1.1\n'), nginx: dir({ 'nginx.conf': file('server {\n    listen 80;\n    root /var/www/html;\n}\n') }) }),
    });
    cwd = '/home/' + user;
    hist = [];
    net.reset();
    setup?.({ sys: net.sys, write });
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
  const lines = n => n.d.replace(/\n$/, '').split('\n');

  const commands = {
    pwd: () => cwd,
    whoami: () => user,
    hostname: () => 'net-lab',
    clear: () => CLEAR,
    echo: a => a.join(' '),
    help: () => `${m('cmds')}: pwd ls cd mkdir touch cat echo rm chmod grep tail sed sudo whoami hostname ip ping nslookup nc curl ss systemctl ufw clear help
${m('redir')}`,

    ls(a) {
      const flags = a.filter(x => x[0] === '-').join(''), paths = a.filter(x => x[0] !== '-');
      const n = node(abs(paths[0] || '.'));
      if (!n) return `ls: ${paths[0]}: ${m('nofile')}`;
      if (n.t === 'f') return paths[0];
      const names = Object.keys(n.c).filter(k => flags.includes('a') || k[0] !== '.').sort();
      if (!flags.includes('l')) return names.join('  ');
      return names.map(k => { const c = n.c[k]; return `${mode(c)} 1 ${user} ${user} ${String(c.t === 'f' ? c.d.length : 4096).padStart(5)} Dec 11 ${k}`; }).join('\n');
    },
    cd(a) {
      const p = a[0] || '~', n = node(abs(p));
      if (!n) return `cd: ${p}: ${m('nofile')}`;
      if (n.t !== 'd') return `cd: ${p}: ${m('notdir')}`;
      cwd = '/' + abs(p).join('/');
    },
    mkdir(a) {
      if (!a[0]) return `mkdir: ${m('missing')}`;
      const [p, name] = parentOf(a[0]);
      if (!p || p.t !== 'd' || !name) return `mkdir: ${a[0]}: ${m('nofile')}`;
      if (p.c[name]) return `mkdir: ${a[0]}: ${m('exists')}`;
      p.c[name] = dir({});
    },
    touch(a) {
      if (!a[0]) return `touch: ${m('missing')}`;
      const [p, name] = parentOf(a[0]);
      if (!p || p.t !== 'd' || !name) return `touch: ${a[0]}: ${m('nofile')}`;
      p.c[name] ??= file();
    },
    cat(a) {
      if (!a[0]) return '';
      return a.map(x => { const n = node(abs(x)); return !n ? `cat: ${x}: ${m('nofile')}` : n.t === 'd' ? `cat: ${x}: ${m('isdir')}` : n.d.replace(/\n$/, ''); }).join('\n');
    },
    rm(a) {
      const [p, name] = parentOf(a[0] || '');
      if (!p || !p.c?.[name]) return `rm: ${a[0] || ''}: ${m('nofile')}`;
      if (p.c[name].t === 'd') return `rm: ${a[0]}: ${m('isdir')}`;
      delete p.c[name];
    },
    chmod(a) {
      if (a.length < 2 || !/^[0-7]{3}$/.test(a[0])) return `chmod: ${m('chmodUse')}`;
      const n = node(abs(a[1]));
      if (!n) return `chmod: ${a[1]}: ${m('nofile')}`;
      n.m = a[0];
    },
    grep(a) {
      if (a.length < 2) return `${m('usage')}: grep PATTERN FILE`;
      const n = node(abs(a[1]));
      if (!n || n.t !== 'f') return `grep: ${a[1]}: ${m('nofile')}`;
      return lines(n).filter(l => l.includes(a[0])).join('\n');
    },
    tail(a) {
      const i = a.indexOf('-n'), count = i >= 0 ? +a[i + 1] || 10 : 10, f = a.filter((x, j) => x[0] !== '-' && j !== i + 1).pop();
      const n = f && node(abs(f));
      return !n || n.t !== 'f' ? `tail: ${f || ''}: ${m('nofile')}` : lines(n).slice(-count).join('\n');
    },
  };

  function run(line) {
    hist.push(line);
    const t = (line.match(/"[^"]*"|'[^']*'|\S+/g) || []).map(x => x.replace(/^["']|["']$/g, ''));
    if (t[0] === 'sudo') t.shift();
    if (!t.length) return `${m('usage')}: sudo COMMAND`;
    const i = t.findIndex(x => x === '>' || x === '>>');
    const out = (commands[t[0]] || (() => `${t[0]}: ${m('notfound')}`))(t.slice(1, i < 0 ? undefined : i));
    if (i < 0) return out || '';
    if (!t[i + 1]) return m('redirect');
    const [p, name] = parentOf(t[i + 1]);
    if (!p || p.t !== 'd' || !name) return `${t[i + 1]}: ${m('nofile')}`;
    const old = p.c[name];
    p.c[name] = file((t[i] === '>>' && old ? old.d : '') + (out || '') + '\n', old ? old.m : '644');
    return '';
  }

  const read = p => { const n = node(abs(p)); return n && n.t === 'f' ? n.d : null; };
  const write = (p, d) => { const [par, name] = parentOf(p); if (par?.t === 'd' && name) par.c[name] = file(d); };
  const net = createNet({ read, write });
  Object.assign(commands, net.commands);
  reset();
  // `view` is what lesson checks can see.
  return { run, reset, setUser: n => { user = n; }, view: { get cwd() { return cwd; }, get user() { return user; }, get home() { return '/home/' + user; }, node: p => node(abs(p)), read, sys: net.sys, ran: re => hist.some(c => re.test(c)) } };
}

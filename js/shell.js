// Simulated shell: an in-memory filesystem plus a table of commands.
// To add a command, add one function to `commands` (it receives an args array and returns output text).
const dir = c => ({ t: 'd', c, m: '755' });
const file = (d = '', m = '644') => ({ t: 'f', d, m });
export const CLEAR = '\f'; // returned by `clear`; the terminal wipes its screen when it sees this

const AUTH_LOG = [
  'Dec 11 08:00:02 sshd[612]: Server listening on 0.0.0.0 port 22',
  'Dec 11 09:14:31 sshd[801]: Failed password for root from 203.0.113.45 port 52114 ssh2',
  'Dec 11 09:14:35 sshd[801]: Failed password for root from 203.0.113.45 port 52118 ssh2',
  'Dec 11 09:20:07 sshd[844]: Accepted publickey for student from 192.168.1.20 port 50211',
  'Dec 11 09:41:12 sshd[912]: Failed password for admin from 203.0.113.45 port 52301 ssh2',
].join('\n') + '\n';

export function createShell() {
  let root, cwd, hist;

  function reset() {
    root = dir({
      home: dir({ student: dir({ 'readme.txt': file('Welcome to the lab.\n'), 'secret.txt': file('api-key=abc123\n') }) }),
      var: dir({ log: dir({ syslog: file('Dec 11 08:00:01 netlab01 systemd: Started OpenBSD Secure Shell server.\n'), 'auth.log': file(AUTH_LOG) }) }),
      etc: dir({ hostname: file('netlab01\n'), hosts: file('127.0.0.1 localhost\n') }),
    });
    cwd = '/home/student';
    hist = [];
  }

  const abs = p => {
    let a = p.startsWith('/') ? [] : cwd.split('/').filter(Boolean);
    if (p.startsWith('~')) { a = ['home', 'student']; p = p.slice(1); }
    for (const s of p.split('/')) { if (!s || s === '.') continue; s === '..' ? a.pop() : a.push(s); }
    return a;
  };
  const node = a => { let n = root; for (const s of a) { if (!n || n.t !== 'd') return null; n = n.c[s]; } return n || null; };
  const parentOf = p => { const a = abs(p), name = a.pop(); return [node(a), name]; };
  const mode = n => (n.t === 'd' ? 'd' : '-') + [...n.m].map(d => (d & 4 ? 'r' : '-') + (d & 2 ? 'w' : '-') + (d & 1 ? 'x' : '-')).join('');
  const lines = n => n.d.replace(/\n$/, '').split('\n');

  const commands = {
    pwd: () => cwd,
    whoami: () => 'student',
    hostname: () => 'netlab01',
    clear: () => CLEAR,
    echo: a => a.join(' '),
    help: () => 'Commands: pwd ls cd mkdir touch cat echo rm chmod grep tail whoami hostname ip ping ss systemctl clear help\nUse > to send output into a file, for example: echo hi > file.txt',

    ls(a) {
      const flags = a.filter(x => x[0] === '-').join(''), paths = a.filter(x => x[0] !== '-');
      const n = node(abs(paths[0] || '.'));
      if (!n) return `ls: cannot access '${paths[0]}': No such file or directory`;
      if (n.t === 'f') return paths[0];
      const names = Object.keys(n.c).filter(k => flags.includes('a') || k[0] !== '.').sort();
      if (!flags.includes('l')) return names.join('  ');
      return names.map(k => { const c = n.c[k]; return `${mode(c)} 1 student student ${String(c.t === 'f' ? c.d.length : 4096).padStart(5)} Dec 11 ${k}`; }).join('\n');
    },
    cd(a) {
      const p = a[0] || '~', n = node(abs(p));
      if (!n) return `cd: ${p}: No such file or directory`;
      if (n.t !== 'd') return `cd: ${p}: Not a directory`;
      cwd = '/' + abs(p).join('/');
    },
    mkdir(a) {
      if (!a[0]) return 'mkdir: missing operand';
      const [p, name] = parentOf(a[0]);
      if (!p || p.t !== 'd' || !name) return `mkdir: cannot create directory '${a[0]}': No such file or directory`;
      if (p.c[name]) return `mkdir: cannot create directory '${a[0]}': File exists`;
      p.c[name] = dir({});
    },
    touch(a) {
      if (!a[0]) return 'touch: missing file operand';
      const [p, name] = parentOf(a[0]);
      if (!p || p.t !== 'd' || !name) return `touch: cannot touch '${a[0]}': No such file or directory`;
      p.c[name] ??= file();
    },
    cat(a) {
      if (!a[0]) return '';
      return a.map(x => { const n = node(abs(x)); return !n ? `cat: ${x}: No such file or directory` : n.t === 'd' ? `cat: ${x}: Is a directory` : n.d.replace(/\n$/, ''); }).join('\n');
    },
    rm(a) {
      const [p, name] = parentOf(a[0] || '');
      if (!p || !p.c?.[name]) return `rm: cannot remove '${a[0] || ''}': No such file or directory`;
      if (p.c[name].t === 'd') return `rm: cannot remove '${a[0]}': Is a directory`;
      delete p.c[name];
    },
    chmod(a) {
      if (a.length < 2 || !/^[0-7]{3}$/.test(a[0])) return 'chmod: use a numeric mode, for example: chmod 600 secret.txt';
      const n = node(abs(a[1]));
      if (!n) return `chmod: cannot access '${a[1]}': No such file or directory`;
      n.m = a[0];
    },
    grep(a) {
      if (a.length < 2) return 'usage: grep PATTERN FILE';
      const n = node(abs(a[1]));
      if (!n || n.t !== 'f') return `grep: ${a[1]}: No such file or directory`;
      return lines(n).filter(l => l.includes(a[0])).join('\n');
    },
    tail(a) {
      const i = a.indexOf('-n'), count = i >= 0 ? +a[i + 1] || 10 : 10, f = a.filter((x, j) => x[0] !== '-' && j !== i + 1).pop();
      const n = f && node(abs(f));
      return !n || n.t !== 'f' ? `tail: cannot open '${f || ''}' for reading: No such file or directory` : lines(n).slice(-count).join('\n');
    },
    ip: a => /^a(ddr)?/.test(a[0] || '')
      ? '1: lo: <LOOPBACK,UP> mtu 65536\n    inet 127.0.0.1/8 scope host lo\n2: eth0: <BROADCAST,MULTICAST,UP> mtu 1500\n    inet 192.168.1.50/24 brd 192.168.1.255 scope global eth0'
      : 'Try: ip a',
    ping(a) {
      let count = 4, host;
      for (let i = 0; i < a.length; i++) { if (a[i] === '-c') count = Math.min(+a[++i] || 4, 10); else if (a[i][0] !== '-') host = a[i]; }
      if (!host) return 'ping: usage error: Destination address required';
      let out = `PING ${host} 56 bytes of data.\n`;
      for (let i = 1; i <= count; i++) out += `64 bytes from ${host}: icmp_seq=${i} ttl=117 time=${(11 + i * 0.7).toFixed(1)} ms\n`;
      return out + `--- ${host} ping statistics ---\n${count} packets transmitted, ${count} received, 0% packet loss`;
    },
    ss: () => 'Netid State  Local Address:Port\ntcp   LISTEN 0.0.0.0:22\nudp   UNCONN 127.0.0.53:53',
    systemctl(a) {
      if (a[0] !== 'status' || !a[1]) return 'Try: systemctl status ssh';
      return a[1].replace('.service', '') === 'ssh'
        ? '● ssh.service - OpenBSD Secure Shell server\n     Active: active (running) since Fri 2026-12-11 08:00:01\n   Main PID: 612 (sshd)'
        : `Unit ${a[1]}.service could not be found.`;
    },
  };

  function run(line) {
    hist.push(line);
    const t = (line.match(/"[^"]*"|'[^']*'|\S+/g) || []).map(x => x.replace(/^["']|["']$/g, ''));
    if (!t.length) return '';
    const i = t.findIndex(x => x === '>' || x === '>>');
    const out = (commands[t[0]] || (() => `${t[0]}: command not found`))(t.slice(1, i < 0 ? undefined : i));
    if (i < 0) return out || '';
    if (!t[i + 1]) return 'syntax error: missing file name after redirect';
    const [p, name] = parentOf(t[i + 1]);
    if (!p || p.t !== 'd' || !name) return `${t[i + 1]}: No such file or directory`;
    const old = p.c[name];
    p.c[name] = file((t[i] === '>>' && old ? old.d : '') + (out || '') + '\n', old ? old.m : '644');
    return '';
  }

  reset();
  // `view` is what lesson checks can see.
  return { run, reset, view: { get cwd() { return cwd; }, node: p => node(abs(p)), ran: re => hist.some(c => re.test(c)) } };
}

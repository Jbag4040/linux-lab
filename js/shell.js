// Simulated shell: an in-memory filesystem plus a table of commands.
// To add a command, add one function to `commands` (it receives an args array and returns output text).
const dir = c => ({ t: 'd', c, m: '755' });
const file = (d = '', m = '644') => ({ t: 'f', d, m });

export function createShell() {
  let root, cwd, hist;

  function reset() {
    root = dir({ home: dir({ student: dir({ 'readme.txt': file('Welcome to the lab.\n') }) }), var: dir({ log: dir({ syslog: file('boot ok\n') }) }) });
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

  const commands = {
    pwd: () => cwd,
    echo: a => a.join(' '),
    ls: a => { const n = node(abs(a[0] || '.')); return !n ? `ls: cannot access '${a[0]}': No such file or directory` : n.t === 'f' ? a[0] : Object.keys(n.c).sort().join('  '); },
    cd: a => { const n = node(abs(a[0] || '~')); if (!n || n.t !== 'd') return `cd: ${a[0]}: No such directory`; cwd = '/' + abs(a[0] || '~').join('/'); },
    mkdir: a => { const p = abs(a[0] || ''), name = p.pop(), parent = node(p); if (!name || !parent || parent.t !== 'd') return 'mkdir: cannot create directory'; parent.c[name] ??= dir({}); },
    touch: a => { const p = abs(a[0] || ''), name = p.pop(), parent = node(p); if (!name || !parent || parent.t !== 'd') return 'touch: cannot touch file'; parent.c[name] ??= file(); },
    cat: a => { const n = node(abs(a[0] || '')); return !n ? `cat: ${a[0]}: No such file or directory` : n.t === 'd' ? `cat: ${a[0]}: Is a directory` : n.d.replace(/\n$/, ''); },
  };

  function run(line) {
    hist.push(line);
    const t = (line.match(/"[^"]*"|\S+/g) || []).map(x => x.replace(/^"|"$/g, ''));
    if (!t.length) return '';
    const i = t.indexOf('>');
    const out = (commands[t[0]] || (() => `${t[0]}: command not found`))(t.slice(1, i < 0 ? undefined : i));
    if (i < 0) return out || '';
    const p = abs(t[i + 1] || ''), name = p.pop(), parent = node(p);
    if (!name || !parent || parent.t !== 'd') return 'cannot write to that path';
    parent.c[name] = file((out || '') + '\n');
    return '';
  }

  reset();
  // `view` is what lesson checks can see.
  return { run, reset, view: { get cwd() { return cwd; }, node: p => node(abs(p)), ran: re => hist.some(c => re.test(c)) } };
}

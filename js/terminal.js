/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
import { CLEAR } from './shell.js?v=20270101035358';
// Terminal UI: renders output, reads input, keeps command history (arrow up and down).
export function createTerminal({ out, input, promptEl, shell, onCommand }) {
  const cmds = []; let pos = 0;
  const print = s => { out.appendChild(document.createTextNode(s + '\n')); out.scrollTop = out.scrollHeight; };
  const printSys = (k, s, cls) => { const e = document.createElement('span'); e.dataset.k = k; if (cls) e.className = cls; e.textContent = s + '\n'; out.appendChild(e); out.scrollTop = out.scrollHeight; };
  const printRaw = (s, cls) => { const e = document.createElement('span'); if (cls) e.className = cls; e.textContent = s + '\n'; out.appendChild(e); out.scrollTop = out.scrollHeight; }; // a line that is not translated again (it has its own numbers)
  const retranslate = f => out.querySelectorAll('[data-k]').forEach(e => { e.textContent = f(e.dataset.k) + '\n'; });
  const prompt = () => { const { cwd, home } = shell.view, here = cwd === home || cwd.startsWith(home + '/') ? '~' + cwd.slice(home.length) : cwd; promptEl.textContent = `${shell.view.user}@net-lab:${here}$`; };

  const SEPARATORS = ['|', ';', '&&', '||', 'sudo'];
  const commonPrefix = names => names.reduce((p, n) => { let i = 0; while (i < p.length && i < n.length && p[i] === n[i]) i++; return p.slice(0, i); });

  const tabComplete = () => {
    const cursor = input.selectionStart ?? input.value.length;
    const before = input.value.slice(0, cursor), after = input.value.slice(cursor);
    const m = before.match(/(\S*)$/);
    const lastToken = m[1], prefix = before.slice(0, before.length - lastToken.length);
    const priorWords = prefix.trimEnd().split(/\s+/).filter(Boolean);
    const isCommandPos = priorWords.length === 0 || SEPARATORS.includes(priorWords[priorWords.length - 1]);

    let names, isPath = false, dirPart = '';
    if (isCommandPos) {
      names = [...shell.commandNames(), 'sudo'].sort();
      names = [...new Set(names)].filter(n => n.startsWith(lastToken));
    } else {
      isPath = true;
      const slash = lastToken.lastIndexOf('/');
      dirPart = slash >= 0 ? lastToken.slice(0, slash + 1) : '';
      const base = slash >= 0 ? lastToken.slice(slash + 1) : lastToken;
      const dnode = shell.view.node(dirPart || '.');
      if (!dnode || dnode.t !== 'd') return;
      names = Object.keys(dnode.c)
        .filter(k => (base.startsWith('.') || k[0] !== '.') && k.startsWith(base))
        .map(k => dnode.c[k].t === 'd' ? k + '/' : k)
        .sort();
    }
    if (names.length === 0) return;

    const already = isPath ? lastToken.slice(dirPart.length) : lastToken;
    if (names.length === 1) {
      const full = isPath ? dirPart + names[0] : names[0];
      const trailing = full.endsWith('/') ? '' : ' ';
      input.value = prefix + full + trailing + after;
      input.setSelectionRange((prefix + full + trailing).length, (prefix + full + trailing).length);
      return;
    }
    const common = commonPrefix(names);
    if (common.length > already.length) {
      const full = isPath ? dirPart + common : common;
      input.value = prefix + full + after;
      input.setSelectionRange((prefix + full).length, (prefix + full).length);
      return;
    }
    print(`${promptEl.textContent} ${input.value}`);
    print(names.join('  '));
  };

  input.addEventListener('keydown', e => {
    if (e.isComposing || e.keyCode === 229) return; // Enter and the arrows belong to the Japanese or Chinese keyboard while it is choosing characters
    if (e.key === 'ArrowUp') { if (pos > 0) input.value = cmds[--pos]; e.preventDefault(); }
    else if (e.key === 'ArrowDown') { input.value = pos < cmds.length - 1 ? cmds[++pos] : (pos = cmds.length, ''); e.preventDefault(); }
    else if (e.key === 'Tab') { e.preventDefault(); tabComplete(); }
    else if (e.ctrlKey && (e.key === 'c' || e.key === 'C')) {
      e.preventDefault();
      print(`${promptEl.textContent} ${input.value}^C`);
      input.value = '';
      prompt();
    }
    else if (e.ctrlKey && (e.key === 'l' || e.key === 'L')) {
      e.preventDefault();
      out.textContent = '';
    }
    else if (e.key === 'Enter') {
      const line = input.value.trim(); input.value = '';
      print(`${promptEl.textContent} ${line}`);
      if (line) {
        cmds.push(line); pos = cmds.length;
        let r;
        try { r = shell.run(line); } catch (err) { console.error(err); r = `bash: ${line.split(/\s+/)[0]}: internal error`; } // a bug in one command must never freeze the terminal
        if (r === CLEAR) out.textContent = ''; else if (r) print(r);
      }
      prompt();
      try { onCommand(); } catch (err) { console.error(err); }
    }
  });

  prompt();
  return { print, printSys, printRaw, retranslate, prompt, clear: () => { out.textContent = ''; } };
}

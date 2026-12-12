import { CLEAR } from './shell.js';
// Terminal UI: renders output, reads input, keeps command history (arrow up and down).
export function createTerminal({ out, input, promptEl, shell, onCommand }) {
  const cmds = []; let pos = 0;
  const print = s => { out.appendChild(document.createTextNode(s + '\n')); out.scrollTop = out.scrollHeight; };
  const printSys = (k, s) => { const e = document.createElement('span'); e.dataset.k = k; e.textContent = s + '\n'; out.appendChild(e); out.scrollTop = out.scrollHeight; };
  const retranslate = f => out.querySelectorAll('[data-k]').forEach(e => { e.textContent = f(e.dataset.k) + '\n'; });
  const prompt = () => { promptEl.textContent = `${shell.view.user}@net-lab:${shell.view.cwd.replace(shell.view.home, '~')}$`; };

  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowUp') { if (pos > 0) input.value = cmds[--pos]; e.preventDefault(); }
    else if (e.key === 'ArrowDown') { input.value = pos < cmds.length - 1 ? cmds[++pos] : (pos = cmds.length, ''); e.preventDefault(); }
    else if (e.key === 'Enter') {
      const line = input.value.trim(); input.value = '';
      print(`${promptEl.textContent} ${line}`);
      if (line) { cmds.push(line); pos = cmds.length; const r = shell.run(line); if (r === CLEAR) out.textContent = ''; else if (r) print(r); }
      prompt(); onCommand();
    }
  });

  prompt();
  return { print, printSys, retranslate, prompt, clear: () => { out.textContent = ''; } };
}

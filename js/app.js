// Wires lessons, scenarios, shell, terminal, and saved progress together.
import { lessons } from './lessons.js';
import { scenarios } from './scenarios.js';
import { createShell } from './shell.js';
import { createTerminal } from './terminal.js';

const items = [...lessons, ...scenarios];
const $ = id => document.getElementById(id);
const KEY = 'linuxlab-progress';
let done = new Set(), current = 0;
try { done = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { /* storage unavailable: progress will not persist */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch { /* ignore */ } };

const shell = createShell();
const term = createTerminal({ out: $('out'), input: $('in'), promptEl: $('prompt'), shell, onCommand: check });

function check() {
  const it = items[current];
  if (!done.has(it.id) && it.check(shell.view)) { done.add(it.id); save(); render(); }
}

function select(i) {
  const prev = items[current], it = items[i];
  current = i;
  if (it.setup || prev.setup) { // entering or leaving a scenario: rebuild the server so nothing carries over
    shell.reset(it.setup);
    term.clear();
    term.print(it.setup ? 'You are logged in to a server that has a problem. Investigate with the terminal.' : 'Lab reset.');
    term.prompt();
  }
  render();
}

function render() {
  const it = items[current];
  $('progress').textContent = `${done.size} of ${items.length} complete`;
  $('lesson').innerHTML = `<h2>${it.title}</h2><p>${it.body}</p><div class="task"><b>Task:</b> ${it.task}</div><details><summary>Hint</summary><p><small>${it.hint}</small></p></details>${done.has(it.id) ? '<p><b>Complete.</b></p>' : ''}`;
  $('nav').replaceChildren(...items.map((x, i) => {
    const b = document.createElement('button');
    b.textContent = x.title;
    if (i === current) b.setAttribute('aria-current', 'step');
    if (done.has(x.id)) b.className = 'done';
    b.onclick = () => select(i);
    return b;
  }));
}

term.print('Welcome to Linux Lab. Type a command to begin.');
render();

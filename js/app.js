// Wires lessons, shell, terminal, and saved progress together.
import { lessons } from './lessons.js';
import { createShell } from './shell.js';
import { createTerminal } from './terminal.js';

const $ = id => document.getElementById(id);
const KEY = 'linuxlab-progress';
let done = new Set(), current = 0;
try { done = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { /* storage unavailable: progress will not persist */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch { /* ignore */ } };

const shell = createShell();
const term = createTerminal({ out: $('out'), input: $('in'), promptEl: $('prompt'), shell, onCommand: check });

function check() {
  const l = lessons[current];
  if (!done.has(l.id) && l.check(shell.view)) { done.add(l.id); save(); render(); }
}

function render() {
  const l = lessons[current];
  $('progress').textContent = `${done.size} of ${lessons.length} complete`;
  $('lesson').innerHTML = `<h2>${l.title}</h2><p>${l.body}</p><div class="task"><b>Task:</b> ${l.task}</div><p><small>Hint: ${l.hint}</small></p>${done.has(l.id) ? '<p><b>Lesson complete.</b></p>' : ''}`;
  $('nav').replaceChildren(...lessons.map((x, i) => {
    const b = document.createElement('button');
    b.textContent = x.title;
    if (i === current) b.setAttribute('aria-current', 'step');
    if (done.has(x.id)) b.className = 'done';
    b.onclick = () => { current = i; render(); };
    return b;
  }));
}

term.print('Welcome to Linux Lab. Type a command to begin.');
render();

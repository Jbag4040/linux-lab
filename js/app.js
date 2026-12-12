// Wires lessons, scenarios, shell, terminal, and saved progress together.
import { lessons } from './lessons.js';
import { scenarios } from './scenarios.js';
import { createShell } from './shell.js';
import { createTerminal } from './terminal.js';
import { LANGS, ui, tr } from './i18n.js';
import { trb, trh } from './i18n-body.js';

const items = [...lessons, ...scenarios];
const $ = id => document.getElementById(id);
const KEY = 'linuxlab-progress';
let done = new Set(), current = 0;
try { done = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { /* storage unavailable: progress will not persist */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch { /* ignore */ } };

let lang = 'en';
try { lang = localStorage.getItem('linuxlab-lang') || (LANGS.map(l => l[0]).find(c => navigator.language?.startsWith(c)) ?? 'en'); } catch { /* keep English */ }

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
    term.print(it.setup ? ui(lang).broken : ui(lang).reset);
    term.prompt();
  }
  render();
}

function render() {
  const it = items[current], u = ui(lang), md = s => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>'), tb = trb(it.id, lang), th = trh(it.id, lang);
  const title = x => tr(x.id, 'title', lang) ?? x.title, task = tr(it.id, 'task', lang);
  $('progress').textContent = u.progress(done.size, items.length);
  $('langl').textContent = u.lang;
  $('lesson').innerHTML = `<h2>${title(it)}</h2><p>${tb ? md(tb) : it.body}</p><div class="task"><b>${u.task}:</b> ${task ? md(task) : it.task}</div><details><summary>${u.hint}</summary><p><small>${th ? md(th) : it.hint}</small></p></details>${u.note ? `<p><small><i>${u.note}</i></small></p>` : ''}${done.has(it.id) ? `<p><b>${u.done}</b></p>` : ''}`;
  $('nav').replaceChildren(...items.map((x, i) => {
    const b = document.createElement('button');
    b.textContent = title(x);
    if (i === current) b.setAttribute('aria-current', 'step');
    if (done.has(x.id)) b.className = 'done';
    b.onclick = () => select(i);
    return b;
  }));
}

$('lang').replaceChildren(...LANGS.map(([c, n]) => Object.assign(document.createElement('option'), { value: c, textContent: n })));
$('lang').value = lang;
document.documentElement.lang = lang;
$('lang').onchange = e => { lang = e.target.value; document.documentElement.lang = lang; try { localStorage.setItem('linuxlab-lang', lang); } catch { /* ignore */ } render(); };

term.print(ui(lang).welcome);
render();

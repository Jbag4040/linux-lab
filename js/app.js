// Wires username screen, sidebar, lessons, scenarios, shell, terminal, language and saved progress together.
import { chapters } from './chapters.js';
import { createShell } from './shell.js';
import { createTerminal } from './terminal.js';
import { LANGS, ui, tr } from './i18n.js';
import { trb, trh, trx } from './i18n-body.js';
import { m, setLang } from './messages.js';

let chapter = chapters[0], items = chapter.items;
const $ = id => document.getElementById(id);
const KEY = 'linuxlab-progress';
let done = new Set(), current = 0, user = '';
let lang = 'en';
try { done = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { /* progress will not persist */ }
try {
  lang = localStorage.getItem('linuxlab-lang') || (LANGS.map(l => l[0]).find(c => navigator.language?.startsWith(c)) ?? 'en');
  user = localStorage.getItem('linuxlab-user') || '';
  chapter = chapters.find(c => c.id === localStorage.getItem('linuxlab-chapter')) ?? chapters[0];
  items = chapter.items;
} catch { /* defaults */ }
setLang(lang);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch { /* ignore */ } };

const shell = createShell();
const term = createTerminal({ out: $('out'), input: $('in'), promptEl: $('prompt'), shell, onCommand: check });

function check() {
  const it = items[current];
  if (!done.has(it.id) && it.check(shell.view)) { done.add(it.id); save(); render(); } else if (it.exam) render(); // exam ticks update live
}

// An item opens once it is done or the one before it is done, so progress always runs in order.
const unlocked = i => i === 0 || done.has(items[i].id) || done.has(items[i - 1].id);

function select(i) {
  if (!items[i] || !unlocked(i)) return;
  const prev = items[current], it = items[i];
  current = i;
  if (it.setup || prev.setup) { // entering or leaving a scenario: rebuild the server so nothing carries over
    shell.reset(it.setup);
    term.clear();
    if (it.setup) { const k = it.exam ? 'examStart' : 'broken'; term.printSys(k, ui(lang)[k]); } else term.printSys('reset', ui(lang).reset);
    term.prompt();
  }
  render();
}

function labels() {
  $('cl').textContent = m('chapterLabel');
  const sel = $('chapter'), cur = sel.value || chapter.id;
  sel.replaceChildren(...chapters.map(c => Object.assign(document.createElement('option'), { value: c.id, textContent: c.title[lang] ?? c.title.en })));
  sel.value = cur;
  for (const id of ['langl', 'lang']) { $(id).setAttribute('aria-label', ui(lang).lang); $(id).title = ui(lang).lang; }
  $('lt').textContent = m('userTitle'); $('lh').textContent = m('userHelp'); $('ll').textContent = m('userLabel');
  $('go').textContent = m('start'); $('chg').textContent = m('changeUser');
}

function render() {
  const it = items[current], u = ui(lang), md = s => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>');
  const tb = trb(it.id, lang), th = trh(it.id, lang), task = tr(it.id, 'task', lang);
  const title = x => tr(x.id, 'title', lang) ?? x.title;
  $('progress').textContent = u.progress(items.filter(x => done.has(x.id)).length, items.length);
  $('chap').textContent = chapter.title[lang] ?? chapter.title.en;
  labels();
  const ex = it.exam ? (trx(it.id, lang) ?? it.tasks.map(t => t.text)) : null;
  const taskHtml = ex
    ? `<div class="task"><b>${u.exam}:</b><ul class="exam">${it.tasks.map((t, i) => `<li class="${t.check(shell.view) ? 'ok' : ''}">${md(ex[i])}</li>`).join('')}</ul></div>`
    : `<div class="task"><b>${u.task}:</b> ${task ? md(task) : it.task}</div><details><summary>${u.hint}</summary><p><small>${th ? md(th) : it.hint}</small></p></details>`;
  $('lesson').innerHTML = `<h2>${title(it)}</h2><p>${md(tb ?? it.body)}</p>${taskHtml}${done.has(it.id) ? `<p><b>${it.exam ? u.examPass : u.done}</b></p>` : ''}`;
  const last = current === items.length - 1, locked = !done.has(it.id);
  $('lesson').insertAdjacentHTML('beforeend', `<div class="pager"><button id="prev" ${current ? '' : 'disabled'}>← ${m('prev')}</button><button id="next" ${last || locked ? 'disabled' : ''} title="${locked && !last ? m('locked') : ''}">${m('next')} →</button></div>`);
  $('prev').onclick = () => select(current - 1);
  $('next').onclick = () => select(current + 1);
  $('nav').replaceChildren(...items.map((x, i) => {
    const b = document.createElement('button');
    b.textContent = title(x);
    b.className = [done.has(x.id) ? 'done' : '', x.setup ? 'sc' : '', x.exam ? 'ex' : ''].join(' ').trim();
    if (i === current) b.setAttribute('aria-current', 'step');
    b.disabled = !unlocked(i);
    b.title = b.disabled ? m('lockedItem') : '';
    b.onclick = () => select(i);
    return b;
  }));
}

function start(name) {
  user = name;
  chapter = chapters.find(c => c.id === $('chapter').value) ?? chapters[0];
  items = chapter.items;
  try { localStorage.setItem('linuxlab-chapter', chapter.id); } catch { /* ignore */ }
  current = Math.max(0, items.findIndex(x => !done.has(x.id))); // resume at the first unfinished item
  try { localStorage.setItem('linuxlab-user', name); } catch { /* ignore */ }
  shell.setUser(name);
  shell.reset(items[current].setup);
  term.clear();
  term.printSys('welcome', ui(lang).welcome);
  term.prompt();
  $('login').hidden = true; $('app').hidden = false; $('chg').hidden = false;
  render();
  $('in').focus();
}

function submit() {
  const name = $('user').value.trim().toLowerCase();
  if (!/^[a-z_][a-z0-9_-]{0,19}$/.test(name)) { $('err').textContent = m('userBad'); return; }
  $('err').textContent = '';
  start(name);
}

$('go').onclick = submit;
$('user').onkeydown = e => { if (e.key === 'Enter') submit(); };
$('chg').onclick = () => { $('login').hidden = false; $('app').hidden = true; $('chg').hidden = true; $('user').value = user; $('chapter').value = chapter.id; $('user').focus(); };

$('lang').replaceChildren(...LANGS.map(([c, n]) => Object.assign(document.createElement('option'), { value: c, textContent: n })));
$('lang').value = lang;
document.documentElement.lang = lang;
$('lang').onchange = e => {
  lang = e.target.value; setLang(lang); document.documentElement.lang = lang;
  try { localStorage.setItem('linuxlab-lang', lang); } catch { /* ignore */ }
  $('err').textContent = ''; term.retranslate(k => ui(lang)[k]); render();
};

$('user').value = user;
render();

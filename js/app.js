// Wires username screen, sidebar, lessons, scenarios, shell, terminal, language and saved progress together.
import { chapters } from './chapters.js?v=20261213214908';
import { createShell } from './shell.js?v=20261213214908';
import { createTerminal } from './terminal.js?v=20261213214908';
import { LANGS, ui, tr } from './i18n.js?v=20261213214908';
import { trb, trh, trx } from './i18n-body.js?v=20261213214908';
import { m, setLang } from './messages.js?v=20261213214908';
import { STEPS } from './hintsteps.js?v=20261213214908';
import { MCQ } from './i18n-mc.js?v=20261213214908';
import { WHY } from './mcwhy.js?v=20261213214908';
import { WHYT } from './i18n-mcwhy.js?v=20261213214908';
import { VERSION } from './version.js?v=20261213214908';

console.info(`Linux Lab build ${VERSION}`); // handy when checking whether a browser is running a stale cached copy

let chapter = chapters[0], items = chapter.items;
const $ = id => document.getElementById(id);
const KEY = 'linuxlab-progress'; // + ':' + username, so every user keeps their own progress
let done = new Set(), current = 0, user = '', admin = false;
const celebrated = new Set(); // chapter ids already celebrated this session, so the banner shows once per chapter
const hintLevel = {}, mcState = {}; // per item: how many hints are open, and the current multiple-choice attempt
let lang = 'en';
try {
  lang = localStorage.getItem('linuxlab-lang') || (LANGS.map(l => l[0]).find(c => navigator.language?.startsWith(c)) ?? 'en');
  user = localStorage.getItem('linuxlab-user') || '';
  chapter = chapters.find(c => c.id === localStorage.getItem('linuxlab-chapter')) ?? chapters[0];
  items = chapter.items;
} catch { /* defaults */ }
setLang(lang);
// Progress is stored per user. The admin account never saves, so reviewing the course cannot unlock anything for real users.
const save = () => { if (admin || !user) return; try { localStorage.setItem(`${KEY}:${user}`, JSON.stringify([...done])); } catch { /* ignore */ } };
function load(name) {
  try {
    let raw = localStorage.getItem(`${KEY}:${name}`);
    const legacy = localStorage.getItem(KEY); // progress saved before it was per user goes to the first user who signs in
    if (raw === null && legacy !== null) { raw = legacy; localStorage.setItem(`${KEY}:${name}`, legacy); localStorage.removeItem(KEY); }
    return new Set(JSON.parse(raw || '[]'));
  } catch { return new Set(); }
}

const shell = createShell();
const term = createTerminal({ out: $('out'), input: $('in'), promptEl: $('prompt'), shell, onCommand: check });

function check() {
  const it = items[current];
  if (it.mc || lockedBy(chapter)) return; // commands typed while a chapter is locked must not complete its lessons
  if (!done.has(it.id) && it.check(shell.view)) { done.add(it.id); save(); render(); celebrate(chapter); } else if (it.tasks) render(); // checklist ticks update live
}

// A brief banner the first time every item in a chapter is done, once per chapter per session.
function celebrate(c) {
  if (celebrated.has(c.id) || !c.items.every(x => done.has(x.id))) return;
  celebrated.add(c.id);
  const el = document.createElement('div');
  el.className = 'celebrate';
  el.textContent = ui(lang).chapDone(c.title[lang] ?? c.title.en);
  $('lesson').prepend(el);
  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => { el.classList.remove('show'); el.addEventListener('transitionend', () => el.remove(), { once: true }); }, 3200);
}

const allItems = () => chapters.flatMap(c => c.items);
const itemTitle = x => tr(x.id, 'title', lang) ?? x.title;
// A chapter can require one item (a quiz or an exam) to be passed first. The admin account skips every lock.
const lockedBy = c => (!admin && c.requires && !done.has(c.requires)) ? allItems().find(i => i.id === c.requires) : null;
// An item opens once it is done or the one before it is done, so progress always runs in order.
const unlockedIn = (c, i) => admin || (!lockedBy(c) && (i === 0 || done.has(c.items[i].id) || done.has(c.items[i - 1].id)));
const unlocked = i => unlockedIn(chapter, i);
const openCh = new Set(); // chapters whose lesson list is expanded in the sidebar

function select(i) { go(chapter, i); }

// Opens lesson i of chapter c (the sidebar can jump to any unlocked lesson of any chapter).
function go(c, i) {
  if (!c.items[i] || !unlockedIn(c, i)) return;
  const prev = items[current], it = c.items[i];
  if (c !== chapter) { chapter = c; items = c.items; try { localStorage.setItem('linuxlab-chapter', c.id); } catch { /* ignore */ } }
  openCh.add(c.id);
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
  for (const id of ['langl', 'lang']) { $(id).setAttribute('aria-label', ui(lang).lang); $(id).title = ui(lang).lang; }
  $('lt').textContent = m('userTitle'); $('lh').textContent = m('userHelp'); $('ll').textContent = m('userLabel');
  $('go').textContent = m('start'); $('chg').textContent = m('changeUser');
  $('tagline').textContent = ui(lang).tagline;
  $('mst').textContent = m('modeTitle'); $('mtt').textContent = m('modeTutorial'); $('mst2').textContent = m('modeScenarios');
  $('modeBackBtn').textContent = m('modeBack');
  $('scTitle').textContent = m('modeScenarios'); $('scBody').textContent = m('modeComingSoon'); $('scBack').textContent = m('modeBack');
}

const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const md = s => String(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>');
const need = it => Math.ceil(it.questions.length * it.pass / 100);

function newAttempt(it) {
  const order = shuffle(it.questions.map((_, i) => i));
  return { order, perm: Object.fromEntries(order.map(i => [i, shuffle(it.questions[i].o.map((_, k) => k))])), ans: {}, result: null };
}

// Text of one question in the chosen language. Neutral questions (commands as options) only translate the stem.
function qText(q) {
  const t = MCQ[lang]?.[q.id];
  return { s: t?.s ?? q.s, o: t?.o ?? q.o };
}

// Where a question comes from, and why the chosen answer is wrong and the right one is right.
function whyHtml(q, tx, picked, u) {
  const w = WHY[q.id]; if (!w) return '';
  const e = WHYT[lang]?.[q.id] ?? w.e;
  let ci = -1, ii = -1; chapters.forEach((c, a) => c.items.forEach((x, b) => { if (x.id === w.r) { ci = a; ii = b; } }));
  const ref = ci < 0 ? '' : `<p class="wref">📖 ${u.wLearn} <b>${md(itemTitle(chapters[ci].items[ii]))}</b> (${chapters[ci].title[lang] ?? chapters[ci].title.en}) <button type="button" class="wopen" data-ch="${ci}" data-it="${ii}" ${unlockedIn(chapters[ci], ii) ? '' : `disabled title="${m('lockedItem')}"`}>${u.wOpen}</button></p>`;
  const bad = picked === undefined ? `<p class="wbad">${u.wNone}</p>` : `<p class="wbad"><b>✗ ${u.wYour}:</b> ${md(tx.o[picked])}<br><b>${u.wBad}:</b> ${md(e[picked])}</p>`;
  return `<div class="why">${ref}${bad}<p class="wgood"><b>✓ ${u.wGood}:</b> ${md(tx.o[q.a])}<br><b>${u.wWhyOk}:</b> ${md(e[q.a])}</p></div>`;
}

function mcHtml(it, u) {
  const st = mcState[it.id] ??= newAttempt(it), n = it.questions.length;
  const head = `<p><small>${u.mcNeed(need(it), n, it.pass)}</small></p>`;
  const qs = st.order.map((qi, pos) => {
    const q = it.questions[qi], tx = qText(q), picked = st.ans[qi];
    const opts = st.perm[qi].map(k => {
      const mark = st.result ? (k === q.a ? ' class="right"' : k === picked ? ' class="wrong"' : '') : '';
      return `<label${mark}><input type="radio" name="q${qi}" value="${k}" ${picked === k ? 'checked' : ''} ${st.result ? 'disabled' : ''}> ${md(tx.o[k])}</label>`;
    }).join('');
    const verdict = st.result ? ` <span class="${picked === q.a ? 'ok' : 'bad'}">${picked === q.a ? '✓ ' + u.mcRight : '✗ ' + u.mcWrong}</span>` : '';
    return `<fieldset class="mcq"><legend>${u.mcQ(pos + 1, n)}${verdict}</legend><p>${md(tx.s)}</p>${opts}${st.result && picked !== q.a ? whyHtml(q, tx, picked, u) : ''}</fieldset>`;
  }).join('');
  const answered = Object.keys(st.ans).length;
  if (st.result) {
    const { c, p } = st.result, ok = c >= need(it);
    return `${head}<div class="task mcres"><b>${u.mcScore(c, n, p)}</b> ${ok ? u.mcPassed : u.mcFailed(need(it), n)}</div>${ok ? '' : `<button id="mcretry">${u.mcRetry}</button>`}${qs}`;
  }
  return `${head}${qs}<div class="mcbar"><span id="mcn">${u.mcAnswered(answered, n)}</span> <button id="mcsubmit">${u.mcSubmit}</button></div>`;
}

function hintsHtml(it, u) {
  const n = hintLevel[it.id] ?? 0, th = trh(it.id, lang);
  let list;
  if (Array.isArray(th)) list = th;
  else if (it.hints) list = it.hints;
  else {
    const full = th ?? it.hint, steps = STEPS[it.id] ?? [], first = (steps[0] ?? '').split(' ').find(w => w !== 'sudo');
    list = [first ? u.h1(`\`${first}\``) : u.h0, steps.length ? u.h2(steps.map(c => `\`${c}\``).join(', ')) : u.h0, full];
  }
  const shown = list.slice(0, n).map((h, i) => `<li><small>${md(h)}</small></li>`).join('');
  return `<div class="hints"><button id="hintbtn" ${n >= 3 ? 'disabled' : ''}>${u.hint} (${n}/3)</button><ol>${shown}</ol></div>`;
}

function render() {
  const it = items[current], u = ui(lang);
  const tb = trb(it.id, lang), task = tr(it.id, 'task', lang);
  const title = itemTitle;
  const doneN = items.filter(x => done.has(x.id)).length;
  $('progress').textContent = u.progress(doneN, items.length) + (admin ? ' · ' + u.adminMode : '');
  $('progressfill').style.width = items.length ? `${Math.round(100 * doneN / items.length)}%` : '0%';
  $('chap').textContent = chapter.title[lang] ?? chapter.title.en;
  labels();
  const lock = lockedBy(chapter);
  if (lock) {
    $('lesson').innerHTML = `<h2>🔒 ${chapter.title[lang] ?? chapter.title.en}</h2><p>${u.chLocked(md(`"${title(lock)}"`))}</p>`;
  } else {
    const listed = it.tasks ? (trx(it.id, lang) ?? it.tasks.map(t => t.text)) : null;
    let taskHtml = '';
    if (it.mc) taskHtml = mcHtml(it, u);
    else if (it.tasks) taskHtml = `<div class="task"><b>${it.exam ? u.exam : u.tasksH}:</b><ul class="exam">${it.tasks.map((t, i) => `<li class="${t.check(shell.view) ? 'ok' : ''}">${md(listed[i])}</li>`).join('')}</ul></div>${it.exam ? '' : hintsHtml(it, u)}`;
    else taskHtml = `<div class="task"><b>${u.task}:</b> ${task ? md(task) : it.task}</div>${hintsHtml(it, u)}`;
    const passMsg = it.mc ? u.mcPassedBanner : it.exam ? u.examPass : u.done;
    $('lesson').innerHTML = `<h2>${title(it)}</h2><p>${md(tb ?? it.body)}</p>${taskHtml}${done.has(it.id) ? `<p><b>${passMsg}</b></p>` : ''}`;
    const last = current === items.length - 1, locked = !done.has(it.id) && !admin;
    $('lesson').insertAdjacentHTML('beforeend', `<div class="pager"><button id="prev" ${current ? '' : 'disabled'}>← ${m('prev')}</button><button id="next" ${last || locked ? 'disabled' : ''} title="${locked && !last ? m('locked') : ''}">${m('next')} →</button></div>`);
    $('prev').onclick = () => select(current - 1);
    $('next').onclick = () => select(current + 1);
    $('hintbtn')?.addEventListener('click', () => { hintLevel[it.id] = Math.min(3, (hintLevel[it.id] ?? 0) + 1); render(); });
    if (it.mc) wireMc(it);
  }
  openCh.add(chapter.id);
  $('nav').replaceChildren(...chapters.map(c => {
    const d = document.createElement('details'), sm = document.createElement('summary'), locked = !!lockedBy(c);
    d.className = 'chap'; d.open = openCh.has(c.id);
    if (c === chapter) d.classList.add('cur');
    const chDoneN = c.items.filter(x => done.has(x.id)).length, chPct = c.items.length ? Math.round(100 * chDoneN / c.items.length) : 0;
    sm.innerHTML = `<span class="chicon">${locked ? '🔒' : (c.icon ?? '')}</span><span class="chtext">${c.title[lang] ?? c.title.en}</span><span class="chcount">${chDoneN}/${c.items.length}</span><span class="bar chbar"><i style="width:${chPct}%"></i></span>`;
    d.append(sm);
    d.addEventListener('toggle', () => { d.open ? openCh.add(c.id) : openCh.delete(c.id); });
    c.items.forEach((x, i) => {
      const b = document.createElement('button');
      b.textContent = title(x);
      b.className = [done.has(x.id) ? 'done' : '', x.setup && !x.exam ? 'sc' : '', x.exam || x.mc ? 'ex' : ''].join(' ').trim();
      if (c === chapter && i === current) b.setAttribute('aria-current', 'step');
      b.disabled = !unlockedIn(c, i);
      b.title = b.disabled ? m('lockedItem') : '';
      b.onclick = () => go(c, i);
      d.append(b);
    });
    return d;
  }));
}

function wireMc(it) {
  const st = mcState[it.id];
  document.querySelectorAll('#lesson input[type=radio]').forEach(r => r.addEventListener('change', () => {
    st.ans[+r.name.slice(1)] = +r.value;
    const el = $('mcn'); if (el) el.textContent = ui(lang).mcAnswered(Object.keys(st.ans).length, it.questions.length);
  }));
  $('mcsubmit')?.addEventListener('click', () => {
    const c = it.questions.filter((q, i) => st.ans[i] === q.a).length, n = it.questions.length;
    st.result = { c, p: Math.round(100 * c / n) };
    const passed = c >= need(it);
    if (passed) { done.add(it.id); save(); }
    render();
    if (passed) celebrate(chapter);
    $('lesson').scrollIntoView?.({ block: 'start' });
  });
  document.querySelectorAll('#lesson .wopen').forEach(b => b.addEventListener('click', () => go(chapters[+b.dataset.ch], +b.dataset.it)));
  $('mcretry')?.addEventListener('click', () => { mcState[it.id] = newAttempt(it); render(); });
}

function start(name, isAdmin = false) {
  if (name !== user || isAdmin !== admin) { for (const k in hintLevel) delete hintLevel[k]; for (const k in mcState) delete mcState[k]; } // a new user starts with fresh hints and exams
  user = name; admin = isAdmin;
  done = isAdmin ? new Set() : load(name);
  items = chapter.items;
  try { localStorage.setItem('linuxlab-chapter', chapter.id); } catch { /* ignore */ }
  current = Math.max(0, items.findIndex(x => !done.has(x.id))); // resume at the first unfinished item
  try { localStorage.setItem('linuxlab-user', isAdmin ? '' : name); } catch { /* ignore */ }
  shell.setUser(isAdmin ? 'admin' : name);
  shell.reset(items[current].setup);
  term.clear();
  term.printSys('welcome', ui(lang).welcome);
  term.prompt();
  $('login').hidden = true; $('app').hidden = false; $('chg').hidden = false;
  render();
  $('in').focus();
}

function submit() {
  if ($('user').value.trim() === 'AMIN*3030') { $('err').textContent = ''; start('admin', true); return; } // admin account: every lesson is unlocked for review
  const name = $('user').value.trim().toLowerCase();
  if (!/^[a-z_][a-z0-9_-]{0,19}$/.test(name)) { $('err').textContent = m('userBad'); return; }
  $('err').textContent = '';
  start(name, false);
}

$('go').onclick = submit;
$('user').onkeydown = e => { if (e.key === 'Enter') submit(); };
$('chg').onclick = () => { $('login').hidden = false; $('app').hidden = true; $('chg').hidden = true; $('user').value = user; $('user').focus(); };

// Logon screen: pick tutorial (the existing username flow) or practice scenarios (a coming-soon placeholder for now).
$('modeTutorial').onclick = () => { $('modesel').hidden = true; $('login').hidden = false; $('user').focus(); };
$('modeScenarios').onclick = () => { $('modesel').hidden = true; $('scenarios').hidden = false; };
$('modeBackBtn').onclick = () => { $('login').hidden = true; $('modesel').hidden = false; };
$('scBack').onclick = () => { $('scenarios').hidden = true; $('modesel').hidden = false; };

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

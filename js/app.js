/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Wires username screen, sidebar, lessons, scenarios, shell, terminal, language and saved progress together.
import { chapters } from './chapters.js?v=20270101053915';
import { practiceChapters } from './practice.js?v=20270101053915';
import { serverChapters } from './servercourse.js?v=20270101053915';
import { createShell } from './shell.js?v=20270101053915';
import { createTerminal } from './terminal.js?v=20270101053915';
import { LANGS, ui } from './i18n.js?v=20270101053915';
import { tr, trb, trh, trx, trr, trp, trq, trw, loadTexts, hasTexts } from './i18n-texts.js?v=20270101053915';
import { trs, loadServer } from './i18n-server.js?v=20270101053915';
import { m, setLang } from './messages.js?v=20270101053915';
import { STEPS } from './hintsteps.js?v=20270101053915';
import { WHY } from './mcwhy.js?v=20270101053915';
import { VERSION } from './version.js?v=20270101053915';
import { playFinale } from './finale.js?v=20270101053915';
import { createClock, fmt, PENALTY_S } from './clock.js?v=20270101053915';
import { playDoomsday } from './doomsday.js?v=20270101053915';
import { startDemo } from './demo.js?v=20270101053915';
import { initMobile } from './mobile.js?v=20270101053915';
import { createAuth } from './auth.js?v=20270101053915';
import { ta, taErr } from './i18n-auth.js?v=20270101053915';
import { createScenery } from './scenery.js?v=20270101053915';
import { createRealLab } from './reallab.js?v=20270101053915';
import { createPages, courseHtml, loadPages, pageText, esc, fill, CASES } from './pages.js?v=20270101053915';
import * as R from './runs.js?v=20270101053915';
import { report } from './report.js?v=20270101053915';

console.info(`Linux Lab build ${VERSION}`); // handy when checking whether a browser is running a stale cached copy

let mode = 'tutorial'; // 'tutorial' (the course), 'server' (the Server Administration course) or 'practice' (the 20 practice scenarios), chosen on the first screen
let course = chapters; // the chapter list of the current mode
let chapter = chapters[0], items = chapter.items;
const $ = id => document.getElementById(id);
const KEY = 'linuxlab-progress'; // + ':' + username, so every user keeps their own progress
/* The maintenance flag is shared with the hub and Latin Lab through sessionStorage on this
   one origin, so admin mode survives a hop between the three pages in the same tab and dies
   when the tab closes. It carries no token: the server knows nothing about it. */
const ADMIN_FLAG = 'labs-admin';
const maintenanceKind = () => { try { return sessionStorage.getItem(ADMIN_FLAG) || null; } catch (e) { return null; } };
const setMaintenance = k => { try { sessionStorage.setItem(ADMIN_FLAG, k); } catch (e) { /* private mode */ } };
const clearMaintenance = () => { try { sessionStorage.removeItem(ADMIN_FLAG); } catch (e) { /* nothing to clear */ } };

let done = new Set(), current = 0, user = '', admin = false, vet = false; // `vet`: the Dead Hand veteran login, which opens only the Impossible scenario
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
const pkey = () => mode === 'practice' ? 'linuxlab-practice' : KEY; // practice progress is kept apart from the tutorial
// The server course shares the progress list of the tutorial (all ids are unique), so accounts sync it without any change to the server.
const chkey = () => ({ practice: 'linuxlab-pchapter', server: 'linuxlab-schapter' })[mode] ?? 'linuxlab-chapter';
// The account layer. It falls back to browser-only accounts when config.js names no API, so the
// site keeps working exactly as before until the Worker is deployed.
const auth = createAuth({ onState: () => { try { syncNote(); } catch { /* the card is not built yet */ } } });
// Real Linux machines for the Server Administration course. Without a lab host in config.js this does nothing at all.
const realLab = createRealLab({ button: $('reallab'), auth, lang: () => lang });
const save = () => {
  if (admin || !user) return;
  try { localStorage.setItem(`${pkey()}:${user}`, JSON.stringify([...done])); } catch { /* ignore */ }
  pushProgress();
};
function load(name) {
  try {
    let raw = localStorage.getItem(`${pkey()}:${name}`);
    const legacy = mode === 'practice' ? null : localStorage.getItem(KEY); // progress saved before it was per user goes to the first user who signs in
    if (raw === null && legacy !== null) { raw = legacy; localStorage.setItem(`${KEY}:${name}`, legacy); localStorage.removeItem(KEY); }
    return new Set(JSON.parse(raw || '[]'));
  } catch { return new Set(); }
}

const scenery = createScenery({ backdrop: $('scene'), plate: $('plate') });
const shell = createShell();
const term = createTerminal({ out: $('out'), input: $('in'), promptEl: $('prompt'), shell, onCommand: check });
// The time limit of the Impossible scenario (see clock.js). It runs only while that scenario is open and unsolved.
const clock = createClock({ el: $('clock'), input: $('in'), ui: () => ui(lang), say: (k, cls) => term.printSys(k, ui(lang)[k], cls), onRetry: () => restartScenario(), onOver: () => showDoom() });
let stopDoom = null, penSeen = new Set(), penCount = 0, rigShown = false;
const endDoom = () => { stopDoom?.(); stopDoom = null; };
const startClock = () => { endDoom(); penSeen = new Set(); penCount = 0; rigShown = false; clock.begin(); term.printSys('impTime', ui(lang).impTime, 'alert'); };
const syncClock = () => { const it = items[current]; if (mode === 'practice' && it.bonus && !done.has(it.id)) startClock(); else { endDoom(); clock.cancel(); } };

// Mistakes in the Impossible scenario: every new one takes 5:00 off the clock (the list is `penalties` of the scenario).
// One typed line is one mistake, and costs 5:00 once. A single command can trip several rules at the same
// time (`sudo reboot` is both a reboot and a command this server does not have), so every rule that matches
// is marked as seen, or it would fire again on the next command, but only the first one is charged. The
// specific rules are listed before the catch-all ones, so the charge carries the message that explains most.
function applyPenalties(it) {
  const u = ui(lang);
  let charged = false;
  for (const p of it.penalties) {
    let k = null; try { k = p.hit(shell.view); } catch { /* a broken check is not a mistake */ }
    if (!k || penSeen.has(p.id + ':' + k)) continue;
    penSeen.add(p.id + ':' + k);
    if (charged) continue;
    charged = true; penCount++;
    term.printRaw(u.impPen(u[p.why], fmt(Math.max(0, clock.remaining() - PENALTY_S))), 'alert'); // the line comes before a possible game over
    clock.penalize(PENALTY_S);
    if (clock.phase() !== 'run') return;
  }
}

// The doomsday screen: the time ran out.
function showDoom(rigged = false) { // `rigged`: every objective is done, but the scenario cannot be won by the rules
  const u = ui(lang), it = items[current];
  const doneN = it.tasks.filter(t => { try { return t.check(shell.view); } catch { return false; } }).length;
  endDoom();
  stopDoom = playDoomsday({ title: rigged ? u.rigTitle : u.doomTitle, sub: rigged ? u.rigSub : u.doomSub, stats: u.doomStats(doneN, it.tasks.length, penCount, '−' + fmt(penCount * PENALTY_S)), retry: u.clkRetry, close: u.finaleClose, sound: u.doomSound, onRetry: () => restartScenario() });
}

function check() {
  if (run) return checkRun();
  const it = items[current];
  if (it.reading || it.mc || it.ticket || (it.talk && !it.tasks) || lockedBy(chapter)) return; // a ticket is checked when it is handed in; commands typed while a chapter is locked must not complete its lessons
  if (it.penalties && clock.phase() === 'run') { applyPenalties(it); if (clock.phase() !== 'run') return; }
  if (!done.has(it.id) && it.check(shell.view)) { done.add(it.id); learned(it); keepWork(it); save(); render(); mobile.solved(); if (it.bonus) finale(clock.stop()); else celebrate(chapter); }
  else if (it.tasks) {
    render(); // checklist ticks update live
    // The Kobayashi Maru moment: every objective is done and the scenario is still lost, because it is rigged. It is shown once; the player may keep going and look for the way out.
    if (it.rig && clock.phase() === 'run' && !rigShown && it.tasks.every(t => { try { return t.check(shell.view); } catch { return false; } })) {
      rigShown = true; term.printSys('rigLine', ui(lang).rigLine, 'alert over'); showDoom(true);
    }
  }
}

// For the work record: when a scenario was solved, whether a hint was open, and the commands. It stays in this browser.
const workKey = name => `linuxlab-work:${name}`, readWork = name => { try { return JSON.parse(localStorage.getItem(workKey(name)) || '{}') ?? {}; } catch { return {}; } };
function keepWork(it) {
  if (admin || !user || !CASES.includes(it)) return;
  const w = readWork(user); w[it.id] ??= { t: Date.now(), h: Object.entries(hintLevel).some(([k, n]) => n > 0 && k.split('#')[0] === it.id), log: shell.view.history.slice(-60).map(c => String(c).slice(0, 400)) };
  try { localStorage.setItem(workKey(user), JSON.stringify(w)); } catch { /* full or blocked */ }
}

// ---- tickets: work, hand in, pass or fail (tickets.js)
let tk = { id: '' }; // { id, verdict: [true, false, …], begin, spoiled }
const ticketState = it => tk.id === it.id ? tk : (tk = { id: it.id });
const mine = s => String(s).replaceAll('{user}', user || GUEST);
function ticketHtml(it, P) {
  const t = trp(it.id, lang), s = ticketState(it), T = P.tk, pass = s.verdict?.every(Boolean), sol = `<pre class="tksol">${esc(mine(it.solution.join('\n')))}</pre>`, behind = `<h3>${esc(T.behind)}</h3><p>${md(t?.w ?? it.debrief)}</p>`;
  return `${it.talk ? chatHtml(it) : ''}${s.verdict ? `<div class="tkv ${pass ? 'pass' : 'fail'}" id="tkv" tabindex="-1" role="status"><b>${esc(pass ? T.pass : T.fail)}</b>${pass ? '' : `<p>${esc(s.verdict.some(Boolean) ? T.part : T.notYet)}</p>`}</div>` : ''}
  <div class="task"><b>${esc(T.expect)}:</b><ul class="exam${s.verdict ? ' judged' : ''}">${it.tasks.map((x, i) => `<li class="${s.verdict ? s.verdict[i] ? 'ok' : 'no' : ''}">${md(t?.s?.[i] ?? x.text)}</li>`).join('')}</ul></div>
  ${pass || s.spoiled ? '' : `<p class="tkhand"><button type="button" class="wmain" id="tkhand">${esc(T.hand)}</button><span class="soft">${esc(T.handNote)}</span></p>`}
  ${pass ? `${behind}<details class="iq"><summary>${esc(T.way)}</summary>${sol}</details><details class="iq"><summary>${esc(T.ask)}</summary><p>${md(t?.d ?? it.direction)}</p><p><a href="#interview">${esc(P.iv.title)}</a></p></details>`
    : s.spoiled ? `<p class="okline warn">${esc(T.spoiled)}</p><h3>${esc(T.way)}</h3>${sol}${behind}`
      : `${s.begin ? `<p><b>${esc(T.beginH)}:</b> ${md(t?.d ?? it.direction)}</p>` : ''}<div class="hints">${s.begin ? '' : `<button type="button" id="tkbegin">${esc(T.begin)}</button> `}<button type="button" id="tksol">${esc(T.sol)}</button></div>`}`;
}
function wireTicket(it, P) {
  const s = ticketState(it), again = () => { const y = scrollY; render(); scrollTo({ top: y }); };
  $('tkbegin')?.addEventListener('click', () => { s.begin = true; hintLevel[it.id] = 1; again(); });
  $('tksol')?.addEventListener('click', e => { const b = e.currentTarget; if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = P.tk.sure; return; } s.spoiled = true; s.verdict = null; hintLevel[it.id] = 2; again(); });
  $('tkhand')?.addEventListener('click', () => {
    s.verdict = it.tasks.map(t => { try { return !!t.check(shell.view); } catch { return false; } }); const open = s.verdict.filter(x => !x).length;
    if (!open && !done.has(it.id)) { done.add(it.id); keepWork(it); save(); } term.printRaw(open ? fill(P.tk.tFail, { n: open }) : P.tk.tPass, open ? 'alert' : ''); render(); const v = $('tkv'); v?.scrollIntoView({ block: 'center' }); v?.focus({ preventScroll: true }); if (!open) celebrate(chapter);
  });
}

// ---- the daily review and the short test (runs.js): the task alone, one after the other, on a fresh server
let run = null, passed = ''; // run: { kind, list, i, peek, ok, out, chapter }; passed: the chapter that the short test has just closed
const rvKey = name => `linuxlab-review:${name}`, readRv = name => { try { return JSON.parse(localStorage.getItem(rvKey(name)) || '{}') ?? {}; } catch { return {}; } };
const writeRv = (name, v) => { try { localStorage.setItem(rvKey(name), JSON.stringify(v)); } catch { /* full or blocked */ } };
function learned(it) { if (admin || !user || !R.single(it)) return; const v = readRv(user); v[it.id] ??= [0, R.today() + 1]; writeRv(user, v); }
function planned(it, alone) { const v = readRv(user); v[it.id] = R.next(v[it.id], R.today(), alone); writeRv(user, v); run.out.push([it.id, alone]); pushProgress(); return v[it.id][1] - R.today(); }
const waiting = (name = user) => { let d = []; try { d = JSON.parse(localStorage.getItem(`${KEY}:${name}`) || '[]'); } catch { /* none */ } return R.due(new Set(d), readRv(name), R.today()); };
function beginRun(kind, c) {
  clock.cancel(); endDoom(); passed = ''; run = { kind, chapter: c, list: kind === 'skip' ? R.draw(c) : waiting().slice(0, R.PER_DAY), i: 0, out: [] }; if (lang !== 'en') loadServer(lang).then(() => { if (run) render(); }); stepRun();
}
function stepRun() {
  const it = run.list[run.i]; run.ok = run.peek = false; run.days = 0;
  if (it) { newChat(null); shell.reset(it.setup); term.clear(); term.printSys(it.setup ? startKey(it) : 'reset', ui(lang)[it.setup ? startKey(it) : 'reset']); term.prompt(); hintLevel['run:' + it.id] = 0; }
  else if (run.kind === 'skip') { const c = run.chapter; for (const id of R.covered(c)) { done.add(id); const x = c.items.find(i => i.id === id); learned(x); } save(); passed = c.id; run = null; go(c, Math.max(0, c.items.findIndex(x => !x.reading && !done.has(x.id))), true); celebrate(c); return; }
  render(); scrollTo({ top: 0 }); if (it && !matchMedia('(max-width:820px)').matches) $('in').focus();
}
function checkRun() {
  const it = run.list[run.i]; if (!it || run.ok || !it.check(shell.view)) return; run.ok = true; const alone = !run.peek && !hintLevel['run:' + it.id];
  if (run.kind === 'review') run.days = planned(it, alone); run.helped = !alone; render(); mobile.solved();
}
function renderRun() {
  const P = pageText(lang), u = ui(lang), it = run.list[run.i], skip = run.kind === 'skip'; if (!P) { loadPages(lang).then(() => { if (run) render(); }); return; } labels(); const V = P.rv, btn = (id, t, main) => `<button id="${id}" type="button" class="${main ? 'wmain' : 'wquiet'}">${esc(t)}</button>`;
  if (!it) { // the end of a review
    const n = waiting().length; $('lesson').innerHTML = `<h2>${esc(run.out.length ? V.done : V.none)}</h2>${run.out.length ? `<ul class="rvlist">${run.out.map(([id, ok]) => `<li class="${ok ? 'ok' : 'no'}">${md(itemTitle(R.LESSONS.find(x => x.id === id)))}</li>`).join('')}</ul>` : ''}${n ? `<p>${esc(fill(V.wait, { n }))}</p>` : ''}<p>${esc(V.why)}</p><p class="wbtn">${n ? btn('rvmore', V.more) : ''}${btn('rvend', P.back, true)}</p>`;
    $('rvmore')?.addEventListener('click', () => beginRun('review')); $('rvend').onclick = () => $('menu').click(); mobile.syncTask(); return;
  }
  const st = trs(it.id, lang), task = st?.k ?? tr(it.id, 'task', lang) ?? it.task, body = st?.b ?? trb(it.id, lang) ?? it.body, last = run.i === run.list.length - 1;
  scenery.lesson([...chapters, ...serverChapters].find(c => c.items.includes(it)), it);
  $('lesson').innerHTML = `<p class="pmeta"><span>${esc(fill(skip ? P.sk.of : V.of, { i: run.i + 1, n: run.list.length }))}</span></p><h2>${md(itemTitle(it))}</h2><div class="task"><b>${esc(skip ? u.task : V.task)}:</b> ${md(task)}</div>${run.ok ? `<p class="okline">${esc(skip ? u.done : run.helped ? V.helped : fill(V.solved, { n: run.days }))}</p>` : ''}
  ${run.ok ? '' : run.peek ? `<p>${md(body)}</p>${hintsHtml({ ...it, id: it.id }, u, 'run:' + it.id)}` : skip ? `<p class="soft">${esc(P.sk.note)}</p>` : `<p>${btn('rvpeek', V.show)}</p><p class="soft">${esc(V.showNote)}</p>`}
  <div class="pager">${btn('rvstop', skip ? P.sk.quit : V.stop)}${run.ok ? btn('rvnext', last ? V.finish : V.next, true) : skip ? '' : btn('rvnext', V.skip)}</div>${wrongHtml(P)}`;
  $('rvpeek')?.addEventListener('click', () => { run.peek = true; render(); }); $('hintbtn')?.addEventListener('click', () => { const k = 'run:' + it.id; hintLevel[k] = Math.min(3, (hintLevel[k] ?? 0) + 1); render(); });
  $('rvnext')?.addEventListener('click', () => { if (!run.ok) planned(it, false); run.i++; stepRun(); }); $('rvstop').onclick = () => { if (skip) { const c = run.chapter; run = null; go(c, Math.max(0, c.items.findIndex(x => !done.has(x.id))), true); } else $('menu').click(); };
  wireWrong(it); mobile.syncTask();
}
const wrongHtml = P => P ? `<p class="wrong"><button type="button" class="wrongbtn">${esc(P.rep.btn)}</button></p>` : '';
const wireWrong = it => { for (const b of document.querySelectorAll('#lesson .wrongbtn')) b.onclick = () => report(pageText(lang), { id: it.id, title: itemTitle(it), lang }); };

// ---- conversations with difficult customers (srv-people.js). The texts: English in the lesson, the others in i18n-people-*.js.
let chat = null;
const newChat = it => { chat = it?.talk ? { id: it.id, steps: it.talk.steps, picks: [], order: it.talk.steps.map(s => shuffle(s.opts.map((_, i) => i))) } : null; shell.view.talk = chat; };
function chatHtml(it) {
  if (chat?.id !== it.id) newChat(it);
  const P = pageText(lang); if (!P) { loadPages(lang).then(() => { if (items[current] === it) render(); }); return ''; }
  const q = it.ticket ? trp(it.id, lang)?.q : null, tr2 = it.ticket ? q && { w: q[0], s: [[q[1], ...q.slice(2).map(([t, note]) => [t, '', note])]] } : trs(it.id, lang), n = chat.picks.length, who = tr2?.w ?? it.talk.who, step = i => { const s = tr2?.s?.[i]; return { say: s?.[0] ?? it.talk.steps[i].say, opts: it.talk.steps[i].opts.map((o, k) => ({ v: o.v, t: s?.[k + 1]?.[0] ?? o.t, re: s?.[k + 1]?.[1] ?? o.re, note: s?.[k + 1]?.[2] ?? o.note })) }; };
  const bub = (cls, name, t) => `<div class="bub ${cls}"><span class="bwho">${md(esc(name))}</span><p>${md(esc(t))}</p></div>`, stuck = n > 0 && !chat.steps[n - 1].opts[chat.picks[n - 1]].v, end = n === chat.steps.length;
  let h = ''; for (let i = 0; i <= Math.min(n, chat.steps.length - 1); i++) { if (i === n && stuck) break; const s = step(i); h += bub('them', who, s.say); if (i < n) { const o = s.opts[chat.picks[i]]; h += bub('me', P.you, o.t) + `<p class="bnote v${o.v}">${md(esc(o.note))}</p>` + (o.re ? bub('them', who, o.re) : ''); } }
  const ask = stuck ? `<p class="bask"><button type="button" id="rephrase">${esc(P.rephrase)}</button></p>` : end ? `<p class="bask bend">${esc(P.over)}</p>` : `<div class="bask"><p>${esc(P.ask)}</p>${chat.order[n].map(k => `<button type="button" class="say" data-k="${k}">${md(esc(step(n).opts[k].t))}</button>`).join('')}</div>`;
  return `<section class="chat" aria-label="${esc(P.talkTag)}"><div class="log" role="log">${h}</div>${ask}</section>`;
}
function wireChat(it) {
  const again = () => { const y = scrollY; render(); scrollTo({ top: y }); const q = document.querySelector('.chat .bask'); if (q) { const r = q.getBoundingClientRect(); if (r.bottom > innerHeight) q.scrollIntoView({ block: 'end' }); q.querySelector('button')?.focus({ preventScroll: true }); } };
  for (const b of document.querySelectorAll('.say')) b.onclick = () => {
    chat.picks.push(+b.dataset.k); const good = chat.picks.length === chat.steps.length && chat.picks.every((p, i) => chat.steps[i].opts[p].v > 0);
    if (it.tasks) { check(); if (!done.has(it.id)) again(); } else { if (good && !done.has(it.id)) { done.add(it.id); save(); } again(); if (good) celebrate(chapter); }
  };
  $('rephrase')?.addEventListener('click', () => { chat.picks.pop(); again(); });
}

// The full-screen victory show for the bonus scenario: plays when it is first solved, and again from the Replay button.
function finale(left = null) { // `left`: seconds that were left on the clock, when the scenario was just solved
  const u = ui(lang);
  playFinale({ title: u.kirkTitle, sub: u.kirkSub, cert: u.kirkCert(user) + (left == null ? '' : ' ' + u.clkWon(fmt(left))), close: u.finaleClose });
}

// A brief banner the first time every item in a chapter is done, once per chapter per session.
function celebrate(c) {
  if (celebrated.has(c.id) || !required(c).every(x => done.has(x.id))) return;
  celebrated.add(c.id);
  const el = document.createElement('div');
  el.className = 'celebrate';
  el.textContent = (c.bonus ? ui(lang).impDone : mode === 'practice' ? ui(lang).levelDone : ui(lang).chapDone)(c.title[lang] ?? c.title.en);
  $('lesson').prepend(el);
  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => { el.classList.remove('show'); el.addEventListener('transitionend', () => el.remove(), { once: true }); }, 3200);
}

const startKey = it => it.prep ? 'prepared' : it.exam ? 'examStart' : it.bonus ? 'impStart' : 'broken'; // the terminal banner of a scenario
const allItems = () => course.flatMap(c => c.items);
const itemTitle = x => trs(x.id, lang)?.t ? trs(x.id, lang).t : x.practice ? (trp(x.id, lang)?.t ?? x.title) : x.reading ? (trr(x.id, lang)?.t ?? x.title) : (tr(x.id, 'title', lang) ?? x.title);
const numbered = x => x.practice ? `${allItems().indexOf(x) + 1}. ${itemTitle(x)}` : itemTitle(x); // practice scenarios are numbered 1 to 20 in order of difficulty
// A chapter can require one item (a quiz or an exam) to be passed first. The admin account skips every lock.
// The bonus level (`gate`) opens when every scenario listed in `gate` is solved.
const lockedBy = c => c.gate ? (admin || vet ? null : (allItems().find(i => c.gate.includes(i.id) && !done.has(i.id)) ?? null)) : (!admin && c.requires && !done.has(c.requires)) ? allItems().find(i => i.id === c.requires) : null;
// An item opens once it is done or the one before it is done, so progress always runs in order.
// Readings are optional: they are always open, and they are invisible to the lock-step that the lessons
// use, so skipping one never blocks the lesson after it. The gate looks back past them to the last item
// that actually had to be completed.
const prevRequired = (c, i) => { for (let k = i - 1; k >= 0; k--) if (!c.items[k].reading) return c.items[k]; return null; };
const unlockedIn = (c, i) => {
  if (admin) return true;
  if (lockedBy(c)) return false;
  if (c.free || c.items[i].reading) return true;
  const p = prevRequired(c, i);
  return !p || done.has(c.items[i].id) || done.has(p.id);
};
const required = c => c.items.filter(x => !x.reading); // progress counts the work, not the reading
const unlocked = i => unlockedIn(chapter, i);
const openCh = new Set(); // chapters whose lesson list is expanded in the sidebar

function select(i) { go(chapter, i); }

// Opens lesson i of chapter c (the sidebar can jump to any unlocked lesson of any chapter).
function go(c, i, fresh = !!run) {
  if (!c.items[i] || !unlockedIn(c, i)) return;
  if (run) run = null; if (c.id !== passed) passed = '';
  const prev = items[current], it = c.items[i];
  if (c !== chapter) { chapter = c; items = c.items; try { localStorage.setItem(chkey(), c.id); } catch { /* ignore */ } }
  openCh.add(c.id);
  current = i; newChat(it); tk = { id: '' };
  if (it.setup || prev.setup || fresh) { // entering or leaving a scenario: rebuild the server so nothing carries over
    shell.reset(it.setup);
    term.clear();
    if (it.setup) { const k = startKey(it); term.printSys(k, ui(lang)[k]); } else term.printSys('reset', ui(lang).reset);
    term.prompt();
  }
  syncClock();
  render();
}

// The phone layer is an enhancement on top of a layout that already works. If it cannot start, say so in
// the console and carry on with no-ops, so a problem there can never stop the lessons from rendering.
const mobile = (() => {
  try { return initMobile({ t: () => ui(lang) }); }
  catch (e) { console.error('Linux Lab: the mobile layer is disabled.', e); return { syncTask() {}, labels() {}, solved() {} }; }
})();

function labels() {
  for (const id of ['langl', 'lang']) { $(id).setAttribute('aria-label', ui(lang).lang); $(id).title = ui(lang).lang; }
  authLabels();
  $('tagline').textContent = ui(lang).tagline;
  $('mst').textContent = m('modeTitle'); $('mtt').textContent = m('modeTutorial'); $('mst2').textContent = m('modeScenarios'); $('mtd').textContent = m('modeTutorialSub'); $('mvt').textContent = m('modeServer'); $('mvd').textContent = m('modeServerSub'); $('msd').textContent = m('modeScenariosSub');
  document.querySelectorAll('.langchips button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.l === lang)));
  $('modeBackBtn').textContent = m('modeBack'); $('menu').textContent = m('modeMenu');
  mobile.labels();
}

const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// Fetches the chosen language of the tutorial and of the practice scenarios, and shows it as soon as it is there.
let noCourse = '';
const courseText = () => { const l = lang; if (hasTexts(l)) return; loadTexts(l).then(ok => { noCourse = ok ? '' : l; if (l === lang && mode !== 'server') render(); }); };
// The same for the Server Administration course, which has files of its own.
let noText = '';
const serverText = () => { const l = lang; loadServer(l).then(ok => { noText = ok ? '' : l; if (l === lang && mode === 'server') render(); }); };
const md = s => { const code = []; return String(s).replace(/`([^`]+)`/g, (m, c) => `\u0001${code.push(c) - 1}\u0002`).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[\s(“„«「])\*([^*\s][^*]*)\*(?=[\s.,;:!?)”“»」]|$)/g, '$1<em>$2</em>').replace(/\u0001(\d+)\u0002/g, (m, i) => `<code>${code[i]}</code>`); };
// Long practice stories: blank line = new block, "## " = heading, a block of "- " lines = bullet list, anything else = paragraph.
const richBody = s => String(s).split('\n\n').map(b => b.startsWith('## ') ? `<h3>${md(b.slice(3))}</h3>` : b.startsWith('- ') ? `<ul class="story">${b.split('\n').map(l => `<li>${md(l.replace(/^- /, ''))}</li>`).join('')}</ul>` : `<p>${md(b)}</p>`).join('');
const need = it => Math.ceil(it.questions.length * it.pass / 100);

function newAttempt(it) {
  const order = shuffle(it.questions.map((_, i) => i));
  return { order, perm: Object.fromEntries(order.map(i => [i, shuffle(it.questions[i].o.map((_, k) => k))])), ans: {}, result: null };
}

// Text of one question in the chosen language. Neutral questions (commands as options) only translate the stem.
function qText(q) {
  const t = trq(q.id, lang);
  return { s: t?.s ?? q.s, o: t?.o ?? q.o };
}

// Where a question comes from, and why the chosen answer is wrong and the right one is right.
function whyHtml(q, tx, picked, u) {
  const w = WHY[q.id]; if (!w) return '';
  const e = trw(q.id, lang) ?? w.e;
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

function hintsHtml(it, u, key = it.id) {
  const n = hintLevel[key] ?? 0, th = trh(it.id, lang);
  let list;
  if (Array.isArray(th)) list = th;
  else if (it.hints) list = it.hints;
  else {
    const full = th ?? it.hint, steps = STEPS[it.id] ?? it.steps ?? [], first = (steps[0] ?? '').split(' ').find(w => w !== 'sudo');
    list = [first ? u.h1(`\`${first}\``) : u.h0, steps.length ? u.h2(steps.map(c => `\`${c}\``).join(', ')) : u.h0, full];
  }
  const shown = list.slice(0, n).map((h, i) => `<li><small>${md(h)}</small></li>`).join('');
  return `<div class="hints"><button id="hintbtn" ${n >= 3 ? 'disabled' : ''}>${u.hint} (${n}/3)</button><ol>${shown}</ol></div>`;
}

// Practice scenarios: hints belong to the first stage that is not solved yet, and they start fresh for every stage.
function stageHintsHtml(it, u, cs, key) {
  if (cs < 0 || !it.stageHints) return '';
  const n = hintLevel[key] ?? 0, list = trp(it.id, lang)?.h?.[cs] ?? it.stageHints[cs];
  const shown = list.slice(0, n).map(h => `<li><small>${md(h)}</small></li>`).join('');
  return `<div class="hints"><button id="hintbtn" ${n >= 3 ? 'disabled' : ''}>${u.hint} (${n}/3) · ${u.stageN(cs + 1)}</button><ol>${shown}</ol></div>`;
}

// Opens a practice scenario by its position in the whole list (the Previous and Next buttons run across levels).
function goPractice(x) {
  const c = course.find(k => k.items.includes(x));
  if (c) go(c, c.items.indexOf(x));
}

function restartScenario() {
  const it = items[current]; tk = { id: '' };
  newChat(it); shell.reset(it.setup); term.clear(); term.printSys('restarted', ui(lang).restarted); term.printSys(startKey(it), ui(lang)[startKey(it)]);
  if (it.bonus) startClock(); else clock.cancel(); // restarting the Impossible scenario starts its clock again, with the 2:00 briefing
  term.prompt();
  render();
}

function render() {
  if (run) return renderRun();
  const it = items[current], u = ui(lang), practice = mode === 'practice';
  if (it.reading && !done.has(it.id)) { done.add(it.id); save(); } // read is read; it gates nothing either way
  const pt = it.practice ? trp(it.id, lang) : null;
  const st = trs(it.id, lang); // the Server Administration course keeps its texts in files of its own
  const tb = st?.b ?? (it.practice ? (pt?.b ?? it.body) : it.reading ? (trr(it.id, lang)?.b ?? it.body) : trb(it.id, lang)), task = st?.k ?? tr(it.id, 'task', lang);
  const title = numbered;
  const pool = practice ? allItems().filter(x => !x.bonus) : required(chapter); // practice shows progress over all 20 scenarios, the tutorial over the current chapter
  const doneN = pool.filter(x => done.has(x.id)).length;
  $('progress').textContent = (practice ? u.practiceProgress : u.progress)(doneN, pool.length) + (admin ? ' · ' + u.adminMode : vet ? ' · 😈' : '');
  $('progressfill').style.width = pool.length ? `${Math.round(100 * doneN / pool.length)}%` : '0%';
  $('chap').textContent = chapter.title[lang] ?? chapter.title.en;
  labels();
  if (!$('app').hidden) scenery.lesson(chapter, it);
  const lock = lockedBy(chapter);
  if (lock) {
    $('lesson').innerHTML = `<h2>${chapter.title[lang] ?? chapter.title.en}</h2><p>${chapter.gate ? u.impLocked(chapter.gate.filter(id => !done.has(id)).length) : u.chLocked(md(`"${title(lock)}"`))}</p>`;
  } else {
    const listed = it.tasks ? (it.practice ? (pt?.s ?? it.tasks.map(t => t.text)) : (st?.g ?? trx(it.id, lang) ?? it.tasks.map(t => t.text))) : null;
    let taskHtml = '', hk = it.id;
    if (it.reading) taskHtml = ''; // a reading asks nothing of the terminal
    else if (it.ticket) { const P = pageText(lang); if (P) taskHtml = ticketHtml(it, P); }
    else if (it.practice) {
      const ok = it.tasks.map(t => { try { return !!t.check(shell.view); } catch { return false; } }), cs = ok.indexOf(false);
      hk = `${it.id}#${cs}`;
      taskHtml = `<div class="task"><b>${it.bonus ? u.objH : u.stagesH}:</b><ul class="exam">${it.tasks.map((t, i) => `<li class="${ok[i] ? 'ok' : ''}">${md(listed[i])}</li>`).join('')}</ul></div>${stageHintsHtml(it, u, cs, hk)}`;
    } else if (it.mc) taskHtml = mcHtml(it, u);
    else if (it.talk && !it.tasks) taskHtml = chatHtml(it);
    else if (it.tasks) taskHtml = `${it.talk ? chatHtml(it) : ''}<div class="task"><b>${it.exam ? u.exam : u.tasksH}:</b><ul class="exam">${it.tasks.map((t, i) => `<li class="${t.check(shell.view) ? 'ok' : ''}">${md(listed[i])}</li>`).join('')}</ul></div>${it.exam ? '' : hintsHtml(it, u)}`;
    else taskHtml = `<div class="task"><b>${u.task}:</b> ${task ? md(task) : it.task}</div>${hintsHtml(it, u)}`;
    const passMsg = it.ticket ? tk.verdict?.every(Boolean) ? '' : `✓ ${esc(pageText(lang)?.tk.pass ?? '')}` : it.talk && !it.tasks ? esc(pageText(lang)?.talkDone ?? '') : it.bonus ? u.impSolved : it.practice ? u.practiceSolved : it.mc ? u.mcPassedBanner : it.exam ? u.examPass : u.done;
    const meta = it.practice ? `<p class="pmeta"><span>${chapter.title[lang] ?? chapter.title.en}</span> · <span>${it.bonus ? u.bonusTag : u.scenarioOf(allItems().indexOf(it) + 1, pool.length)}</span>${it.ticket && pageText(lang) ? ` · <span>${esc(pageText(lang).tk.tag)}</span>` : ''} <button id="restart" type="button">↻ ${u.restart}</button></p>`
      : it.reading || (it.talk && !it.tasks) ? `<p class="pmeta rdmeta"><span>${it.reading ? u.readingTag : esc(pageText(lang)?.talkTag ?? '')}</span></p>` : '';
    const enOnly = lang !== 'en' && (mode === 'server' ? !st && noText === lang : noCourse === lang) ? `<p class="enonly">${u.enOnly}</p>` : ''; // the file with the translation did not arrive
    $('lesson').innerHTML = `<h2>${title(it)}</h2>${enOnly}${meta}${it.bonus && !done.has(it.id) ? `<p class="timenote">${u.impTime}</p>` : ''}${it.practice || it.reading ? richBody(tb ?? it.body) : `<p>${md(tb ?? it.body)}</p>`}${taskHtml}${!it.reading && done.has(it.id) ? `<p><b>${passMsg}</b></p>${it.bonus ? `<p><button id="replay" type="button">${u.finaleReplay}</button></p>` : ''}` : ''}`;
    const all = practice ? allItems() : items, pos = all.indexOf(it);
    const nx = all[pos + 1], nxLocked = practice && !!nx && !!lockedBy(course.find(k => k.items.includes(nx)));
    const last = pos === all.length - 1 || nxLocked, locked = !practice && !it.reading && !done.has(it.id) && !admin; // practice scenarios are never locked, except the bonus level
    $('lesson').insertAdjacentHTML('beforeend', `<div class="pager"><button id="prev" ${pos ? '' : 'disabled'}>← ${m('prev')}</button><button id="next" ${last || locked ? 'disabled' : ''} title="${locked && !last ? m('locked') : ''}">${m('next')} →</button></div>`);
    $('prev').onclick = () => practice ? goPractice(all[pos - 1]) : select(current - 1);
    $('next').onclick = () => practice ? goPractice(all[pos + 1]) : select(current + 1);
    $('restart')?.addEventListener('click', restartScenario);
    $('replay')?.addEventListener('click', () => finale());
    $('hintbtn')?.addEventListener('click', () => { hintLevel[hk] = Math.min(3, (hintLevel[hk] ?? 0) + 1); render(); });
    if (it.mc) wireMc(it); if (it.talk) wireChat(it); if (it.ticket && pageText(lang)) wireTicket(it, pageText(lang));
    const P = pageText(lang); if (P) {
      if (passed === chapter.id) $('lesson').insertAdjacentHTML('afterbegin', `<p class="okline">${esc(fill(P.sk.pass, { c: chapter.title[lang] ?? chapter.title.en }))}</p>`);
      if (!practice && !admin && R.testable(chapter, done)) { $('lesson').insertAdjacentHTML('beforeend', `<p class="skiprow"><button id="skipch" type="button">${esc(P.sk.open)}</button></p>`); $('skipch').onclick = () => beginRun('skip', chapter); }
      $('lesson').insertAdjacentHTML('beforeend', wrongHtml(P)); wireWrong(it);
    }
  }
  openCh.add(chapter.id);
  $('nav').replaceChildren(...course.map(c => {
    const d = document.createElement('details'), sm = document.createElement('summary'), locked = !!lockedBy(c);
    d.className = 'chap'; d.open = openCh.has(c.id);
    if (c === chapter) d.classList.add('cur');
    if (c.bonus) d.classList.add('bonus');
    const req = required(c), chDoneN = req.filter(x => done.has(x.id)).length, chPct = req.length ? Math.round(100 * chDoneN / req.length) : 0;
    sm.innerHTML = `<span class="chtext">${c.title[lang] ?? c.title.en}</span><span class="chcount">${chDoneN}/${req.length}</span><span class="bar chbar"><i style="width:${chPct}%"></i></span>`;
    sm.prepend(scenery.chapterThumb(c)); d.classList.toggle('locked', locked);
    d.append(sm);
    d.addEventListener('toggle', () => { d.open ? openCh.add(c.id) : openCh.delete(c.id); });
    c.items.forEach((x, i) => {
      const b = document.createElement('button');
      b.textContent = title(x);
      b.className = [done.has(x.id) ? 'done' : '', x.reading ? 'rd' : '', x.setup && !x.exam && !x.prep ? 'sc' : '', x.exam || x.mc ? 'ex' : ''].join(' ').trim();
      if (c === chapter && i === current) b.setAttribute('aria-current', 'step');
      b.disabled = !unlockedIn(c, i);
      b.title = b.disabled ? m('lockedItem') : '';
      b.onclick = () => go(c, i);
      d.append(b);
    });
    return d;
  }));
  mobile.syncTask();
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

function start(name, isAdmin = false, isVet = false) {
  if (name !== user || isAdmin !== admin) { for (const k in hintLevel) delete hintLevel[k]; for (const k in mcState) delete mcState[k]; } // a new user starts with fresh hints and exams
  user = name; admin = isAdmin; vet = isVet; run = null; passed = '';
  done = isAdmin ? new Set() : load(name);
  course = { practice: practiceChapters, server: serverChapters }[mode] ?? chapters;
  if (mode === 'practice') chapter = (isVet ? course.find(c => c.bonus) : null) ?? course.find(c => c.items.some(x => !done.has(x.id))) ?? course[0]; // resume at the first unsolved scenario
  else { let saved = null; try { saved = localStorage.getItem(chkey()); } catch { /* ignore */ } chapter = course.find(c => c === chapter) ?? course.find(c => c.id === saved) ?? course[0]; }
  items = chapter.items;
  try { localStorage.setItem(chkey(), chapter.id); } catch { /* ignore */ }
  current = Math.max(0, items.findIndex(x => !done.has(x.id))); // resume at the first unfinished item
  try { localStorage.setItem('linuxlab-user', isAdmin || isVet ? '' : name); } catch { /* ignore */ }
  shell.setUser(isAdmin ? 'admin' : name);
  newChat(items[current]); shell.reset(items[current].setup);
  term.clear();
  term.printSys('welcome', ui(lang)[{ practice: 'practiceWelcome', server: 'serverWelcome' }[mode] ?? 'welcome']);
  if (items[current].setup) term.printSys(startKey(items[current]), ui(lang)[startKey(items[current])]);
  syncClock();
  term.prompt();
  $('login').hidden = true; $('app').hidden = false; $('chg').hidden = false; $('menu').hidden = false;
  render();
  $('in').focus();
}

// ---------------------------------------------------------------------------------------------------
// Accounts. Three panes share the login card: sign in / create account, password recovery, and the
// one-time screen that shows a new account's recovery phrase.
// ---------------------------------------------------------------------------------------------------
let authTab = 'in';           // 'in' = sign in, 'up' = create an account
let afterPhrase = null;       // the sign-in to finish once the new user has written their phrase down

const PANES = { auth: 'paneAuth', recover: 'paneRecover', phrase: 'panePhrase' };
function showPane(which) {
  for (const [name, id] of Object.entries(PANES)) $(id).hidden = name !== which;
  $('err').textContent = '';
  $('modeBackBtn').hidden = which === 'phrase';   // no going back while a phrase is on screen
}
function setTab(which) {
  authTab = which;
  $('tabSignin').setAttribute('aria-selected', String(which === 'in'));
  $('tabSignup').setAttribute('aria-selected', String(which === 'up'));
  const up = which === 'up';
  $('lp2').hidden = !up; $('pass2').hidden = !up;
  $('pass').autocomplete = up ? 'new-password' : 'current-password';
  $('forgot').hidden = up;
  $('err').textContent = '';
  authLabels();
}
// The note under the card says plainly where progress is being kept, which is the sort of thing a
// person deserves to know without having to ask.
function syncNote() {
  const t = ta(lang), el = $('syncnote');
  const text = {
    off: t.syncLocal, offline: t.syncOffline, syncing: t.syncSaving,
    expired: t.errSession,                       // the server stopped trusting this session mid-lesson
    synced: auth.signedIn() ? t.syncOn : '', unknown: t.syncReady,
  }[auth.state] ?? '';
  el.textContent = text;
  const warn = auth.state === 'offline' || auth.state === 'expired';
  const ok = (auth.state === 'synced' && auth.signedIn()) || auth.state === 'unknown';
  el.className = 'syncnote' + (warn ? ' warn' : ok ? ' on' : '');
}
function authLabels() {
  const t = ta(lang), up = authTab === 'up';
  $('tabSignin').textContent = t.tabIn; $('tabSignup').textContent = t.tabUp;
  $('lt').textContent = up ? t.titleUp : t.titleIn;
  $('lh').textContent = up ? t.helpUp : t.helpIn;
  $('ll').textContent = t.labUser; $('lp').textContent = t.labPass; $('lp2').textContent = t.labPass2;
  $('user').placeholder = t.phUser; $('pass').placeholder = t.phPass; $('pass2').placeholder = t.phPass;
  $('go').textContent = up ? t.btnUp : t.btnIn;
  $('forgot').textContent = t.forgot; $('privacy').textContent = t.privacy;
  $('pwtoggle').setAttribute('aria-label', t.showPass); $('pwtoggle').title = t.showPass;
  $('rt').textContent = t.recTitle; $('rh').textContent = t.recHelp;
  $('lrp').textContent = t.labPhrase; $('lnp').textContent = t.labNewPass;
  $('phrase').placeholder = t.phPhrase; $('newpass').placeholder = t.phPass;
  $('recgo').textContent = t.btnRec; $('recback').textContent = t.backIn;
  $('pht').textContent = t.phraseTitle; $('phh').textContent = t.phraseHelp;
  $('phcopy').textContent = t.phraseCopy; $('phackt').textContent = t.phraseAck; $('phgo').textContent = t.btnPhraseGo;
  realLab.show(mode === 'server' && !$('app').hidden && auth.signedIn() && !admin && !vet);
  $('chg').textContent = auth.signedIn() ? t.signOut : m('changeUser');
  syncNote();
}

// Runs an auth call with the button disabled, so a slow network cannot produce two accounts from
// one impatient double-click.
async function busy(btn, fn) {
  if (btn.disabled) return;
  const label = btn.textContent;
  btn.disabled = true; btn.textContent = ta(lang).busy; $('err').textContent = '';
  try { return await fn(); }
  catch (err) { $('err').textContent = taErr(lang, err?.code); return null; }
  finally { btn.disabled = false; btn.textContent = label; }
}

// Progress moves between devices as two sets of finished ids. Merging is a union: finishing a
// lesson is permanent, so the laptop's work and the phone's work can both be kept with no conflict.
const progKeys = name => ({ tutorial: `${KEY}:${name}`, practice: `linuxlab-practice:${name}` });
function snapshot(name) {
  const k = progKeys(name), get = s => { try { return JSON.parse(localStorage.getItem(s) || '[]'); } catch { return []; } };
  let chapter = null, pchapter = null;
  try { chapter = localStorage.getItem('linuxlab-chapter'); pchapter = localStorage.getItem('linuxlab-pchapter'); } catch { /* ignore */ }
  return { tutorial: get(k.tutorial), practice: get(k.practice), chapter, pchapter, labs: { linux: { updated: Date.now(), data: { rv: readRv(name) } } } };
}
function absorb(name, remote) {
  if (!remote) return;
  writeRv(name, R.mergeReview(readRv(name), remote.labs?.linux?.data?.rv));
  const k = progKeys(name);
  for (const which of ['tutorial', 'practice']) {
    let mine = []; try { mine = JSON.parse(localStorage.getItem(k[which]) || '[]'); } catch { /* ignore */ }
    const both = [...new Set([...mine, ...(remote[which] || [])])];
    try { localStorage.setItem(k[which], JSON.stringify(both)); } catch { /* ignore */ }
  }
  try {
    if (remote.chapter) localStorage.setItem('linuxlab-chapter', remote.chapter);
    if (remote.pchapter) localStorage.setItem('linuxlab-pchapter', remote.pchapter);
  } catch { /* ignore */ }
}
// Called after every save(): sends the merged picture up, batched by auth.js.
const pushProgress = () => { if (auth.signedIn() && user && user !== GUEST && !admin) auth.push(snapshot(user)); };

// Signs a real account in: pull what the server knows, fold it together with what this browser
// knows, then open the lab at the first unfinished item.
async function enter(name) {
  absorb(name, await auth.pull());
  $('err').textContent = '';
  start(name, false);
  pushProgress(); // after start(), which sets the user: what a guest has brought along must reach the server at once
}

function submit(ev) {
  ev?.preventDefault();
  const typed = $('user').value.trim();
  // The two maintenance logins are handled here and never reach the account server, so they cannot
  // be registered, guessed from the user list or locked out by the rate limiter. The flag is also
  // written so the hub and Latin Lab agree about admin mode; see maintenanceKind above.
  if (typed === 'AMIN*3030') { $('err').textContent = ''; setMaintenance('admin'); start('admin', true); return; }      // admin: everything unlocked, nothing saved
  if (typed === 'DEADHAND*235958') { $('err').textContent = ''; setMaintenance('vet'); start('deadhand', false, true); return; } // veteran: opens the bonus scenario

  const name = typed.toLowerCase(), pass = $('pass').value;
  if (!/^[a-z_][a-z0-9_-]{0,19}$/.test(name)) { $('err').textContent = ta(lang).errUserBad; return; }

  if (authTab === 'up') {
    if (pass.length < 8) { $('err').textContent = ta(lang).errPassShort; return; }
    if (pass !== $('pass2').value) { $('err').textContent = ta(lang).errPassMatch; return; }
    busy($('go'), async () => {
      const out = await auth.register(name, pass);
      $('pass').value = ''; $('pass2').value = '';
      $('phrasebox').textContent = out.phrase;
      $('phack').checked = false;
      $('phcopy').textContent = ta(lang).phraseCopy;
      afterPhrase = name;
      showPane('phrase');
      authLabels();
    });
  } else {
    busy($('go'), async () => {
      await auth.signIn(name, pass);
      $('pass').value = '';
      await enter(name);
      authLabels();
    });
  }
}

$('paneAuth').addEventListener('submit', submit);
$('tabSignin').onclick = () => setTab('in');
$('tabSignup').onclick = () => setTab('up');
$('pwtoggle').onclick = () => {
  const on = $('pass').type === 'password';
  $('pass').type = $('pass2').type = on ? 'text' : 'password';
  $('pwtoggle').setAttribute('aria-pressed', String(on));
};
$('forgot').onclick = () => { $('phrase').value = ''; $('newpass').value = ''; showPane('recover'); $('phrase').focus(); };
$('recback').onclick = () => { showPane('auth'); $('user').focus(); };
$('paneRecover').addEventListener('submit', ev => {
  ev.preventDefault();
  const name = $('user').value.trim().toLowerCase(), phrase = $('phrase').value.trim(), pass = $('newpass').value;
  if (!/^[a-z_][a-z0-9_-]{0,19}$/.test(name)) { $('err').textContent = ta(lang).errUserBad; return; }
  if (!phrase) { $('err').textContent = ta(lang).errPhrase; return; }
  if (pass.length < 8) { $('err').textContent = ta(lang).errPassShort; return; }
  busy($('recgo'), async () => {
    await auth.recover(name, phrase, pass);
    $('phrase').value = ''; $('newpass').value = '';
    showPane('auth');
    await enter(name);
    authLabels();
  });
});

$('phcopy').onclick = async () => {
  try { await navigator.clipboard.writeText($('phrasebox').textContent); $('phcopy').textContent = ta(lang).phraseCopied; }
  catch { // clipboard permission denied, or an insecure origin: select it so it can be copied by hand
    const r = document.createRange(); r.selectNodeContents($('phrasebox'));
    const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
  }
};
$('phgo').onclick = () => {
  if (!$('phack').checked) { $('err').textContent = ta(lang).errAck; return; }
  const name = afterPhrase; afterPhrase = null;
  $('phrasebox').textContent = '';   // off the screen as soon as it is acknowledged
  showPane('auth'); adoptGuest(name);
  enter(name).then(authLabels);
};

$('chg').onclick = async () => {
  endDoom(); clock.cancel();
  /* Leaving the account also leaves admin mode. Without this, the flag survives and pick()
     drops you straight back in, so the button would look broken. */
  clearMaintenance();
  if (auth.signedIn()) { await auth.flush(); await auth.signOut(); }
  realLab.show(false);
  scenery.course(mode);
  $('login').hidden = false; $('app').hidden = true; $('chg').hidden = true; $('menu').hidden = true;
  $('pass').value = ''; $('pass2').value = '';
  setTab('in'); showPane('auth');
  $('user').value = user === GUEST ? '' : user; $('user').focus();
};

// First screen: pick the tutorial or the practice scenarios. A signed-in visitor goes straight
// through to where they left off; everybody else meets the account card. `mode` decides what starts.
// Without an account: everything is kept in this browser under the name `guest`. An account that is created later takes
// this progress with it (see $('phgo')).
const GUEST = 'guest';
$('guestgo').onclick = () => { $('err').textContent = ''; start(GUEST, false); authLabels(); };
function adoptGuest(name) {
  if (name === GUEST) return;
  try {
    const from = progKeys(GUEST), to = progKeys(name), get = k => { try { return JSON.parse(localStorage.getItem(k) || '[]'); } catch { return []; } };
    for (const w of ['tutorial', 'practice']) { const g = get(from[w]); if (g.length) localStorage.setItem(to[w], JSON.stringify([...new Set([...get(to[w]), ...g])])); localStorage.removeItem(from[w]); }
    const w = { ...readWork(GUEST), ...readWork(name) }; if (Object.keys(w).length) localStorage.setItem(workKey(name), JSON.stringify(w)); localStorage.removeItem(workKey(GUEST));
    writeRv(name, R.mergeReview(readRv(name), readRv(GUEST))); localStorage.removeItem(rvKey(GUEST));
  } catch { /* storage is blocked: there is nothing to take along */ }
}

function pick(m2) {
  mode = m2; $('modesel').hidden = true; scenery.course(m2);
  /* A maintenance login set at the hub is honoured here, and takes precedence over a real
     session: without this, signing in at the hub skipped the screen below, which is the
     only place that understood AMIN*3030, so the admin login became unreachable. */
  const maint = maintenanceKind();
  if (maint === 'admin') { start('admin', true); return; }
  if (maint === 'vet') { start('deadhand', false, true); return; }
  if (auth.signedIn()) { enter(auth.user).then(authLabels); return; }
  $('login').hidden = false; setTab(authTab); showPane('auth'); $('user').focus();
}
$('modeTutorial').onclick = () => pick('tutorial');
$('modeServer').onclick = () => pick('server');
$('modeScenarios').onclick = () => pick('practice');
// The review starts from the first screen, with the account or, without one, with what this browser knows
$('lrev').onclick = async () => { mode = 'tutorial'; $('modesel').hidden = true; if (auth.signedIn()) await enter(auth.user); else start(GUEST, false); authLabels(); beginRun('review'); };
$('modeBackBtn').onclick = () => { $('login').hidden = true; $('modesel').hidden = false; scenery.home(); };
for (const a of document.querySelectorAll('.modeart')) a.append(scenery.courseThumb(a.dataset.course));
scenery.home();
startDemo(document.querySelector('.demo'), () => !$('modesel').hidden && !document.hidden);
$('menu').onclick = () => { realLab.show(false); endDoom(); clock.cancel(); $('app').hidden = true; $('chg').hidden = true; $('menu').hidden = true; $('modesel').hidden = false; run = null; scenery.home(); pageLabels(); };

$('lang').replaceChildren(...LANGS.map(([c, n]) => Object.assign(document.createElement('option'), { value: c, textContent: n })));
$('lang').value = lang;
document.documentElement.lang = lang;
// Quick language picker on the first screen; it drives the same select as the header.
document.querySelector('.langchips').replaceChildren(...LANGS.map(([c, n]) => {
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = n; b.lang = c; b.dataset.l = c;
  b.onclick = () => { $('lang').value = c; $('lang').dispatchEvent(new Event('change')); };
  return b;
}));
$('lang').onchange = e => {
  lang = e.target.value; setLang(lang); document.documentElement.lang = lang;
  try { localStorage.setItem('linuxlab-lang', lang); } catch { /* ignore */ }
  $('err').textContent = ''; term.retranslate(k => ui(lang)[k]); clock.draw(); render(); serverText(); courseText(); pageLabels(); if (pages.open()) pages.show();
};

// ---- the pages beside the courses: work record, employers, field guide
const doneCases = () => { const name = auth.signedIn() ? auth.user : user || GUEST, k = progKeys(name), get = s => { try { return JSON.parse(localStorage.getItem(s) || '[]'); } catch { return []; } }, ids = new Set([...get(k.tutorial), ...get(k.practice)]), w = readWork(name); return { name, ids, map: new Map(CASES.filter(i => ids.has(i.id)).map(i => [i.id, w[i.id] ?? { t: 0, h: true }])) }; };
let under = null;
const pages = createPages($('page'), { lang: () => lang, title: itemTitle, done: () => doneCases().map, user: () => { const n = doneCases().name; return n === GUEST ? '' : n; }, ids: () => doneCases().ids, report: a => report(pageText(lang), a), courses: P => courseHtml(P, lang, doneCases().ids),
  onOpen: () => { realLab.show(false); clock.cancel(); if (under) return; under = ['modesel', 'login', 'app'].find(id => !$(id).hidden) ?? 'modesel'; endDoom(); $(under).hidden = true; scenery.home(); }, onClose: () => { if (!under) return; $(under).hidden = false; if (under === 'app') render(); under = null; },
  onTry: () => { under = null; mode = 'practice'; $('modesel').hidden = true; $('login').hidden = true; $('app').hidden = true; if (auth.signedIn()) enter(auth.user).then(authLabels); else { start(GUEST, false); authLabels(); } } });
function pageLabels() { loadPages(lang).then(P => { for (const [id, t] of [['lguide', P.guide], ['lrec', P.rec], ['lemp', P.emp], ['guestgo', P.guest], ['guestnote', P.guestNote], ['lead2', P.lead2], ['liv', P.iv.title], ['lex', P.ex.title], ['ltl', P.tl.link]]) $(id).textContent = t; $('ltl').hidden = lang === 'en';
  const name = auth.signedIn() ? auth.user : GUEST, n = waiting(name).length; $('lrev').hidden = !n || !!maintenanceKind(); $('lrev').innerHTML = `<b>${esc(P.rv.title)}</b> <span>${esc(fill(P.rv.due, { n }))}</span>`; if (!$('app').hidden) render(); }, () => {}); }
// The buttons at the top leave an open page as well: the click goes on to its own work afterwards
for (const id of ['menu', 'chg']) $(id).addEventListener('click', () => { if (!pages.open()) return; under = null; $('page').hidden = true; $('page').innerHTML = ''; document.title = 'Linux Lab'; history.replaceState(null, '', location.pathname + location.search); });
// A page that is opened directly needs the titles of the server course in the chosen language first
function serverPages() { loadServer(lang).then(() => pages.show()); }
$('page').addEventListener('click', e => { if (e.target.closest('a[href="#"]')) { e.preventDefault(); location.hash = ''; } });

$('user').value = auth.user || (user === GUEST ? '' : user);
setTab('in');
showPane('auth');
render();
serverText(); courseText(); pageLabels(); serverPages();
// Ask the API whether it is there, so the card can say whether progress will follow this person to
// another device. Nothing waits on the answer: the lab is usable either way.
auth.probe().then(syncNote);
// A last push on the way out catches progress made in the final seconds before a tab is closed.
addEventListener('pagehide', () => { if (auth.signedIn() && user && !admin) auth.flush(); });

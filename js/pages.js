/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The pages beside the courses: the work record (your own, a sample, or one shared by a link), the page for employers
// and the field guide. They are opened by the part of the address after the #, and their texts are fetched on demand.
import { MAN } from './man.js?v=20270101194153';
import { tr, trb, trh, trx, trr, trp, trq, trm, loadTexts } from './i18n-texts.js?v=20270101194153';
import { trs, loadServer } from './i18n-server.js?v=20270101194153';
import { chapters } from './chapters.js?v=20270101194153';
import { serverChapters } from './servercourse.js?v=20270101194153';
import { practiceChapters } from './practice.js?v=20270101194153';

const LOAD = { en: () => import('./i18n-pages-en.js?v=20270101194153'), es: () => import('./i18n-pages-es.js?v=20270101194153'), de: () => import('./i18n-pages-de.js?v=20270101194153'), la: () => import('./i18n-pages-la.js?v=20270101194153'), th: () => import('./i18n-pages-th.js?v=20270101194153'), ja: () => import('./i18n-pages-ja.js?v=20270101194153'), zh: () => import('./i18n-pages-zh.js?v=20270101194153') };
const T = {}; let last = null;
/** The texts of a language. English is the way out when a file could not be fetched. */
export const loadPages = async l => { if (!T[l]) try { T[l] = (await LOAD[l]()).default; } catch { if (l !== 'en') return loadPages('en'); throw new Error('no texts'); } last = T[l]; return T[l]; };
export const pageText = l => T[l] ?? T.en ?? last;

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const line = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>');
export const fill = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => o[k] ?? m);
const DAY = 864e5, b64 = { to: s => btoa(unescape(encodeURIComponent(s))).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, ''), from: s => decodeURIComponent(escape(atob(s.replaceAll('-', '+').replaceAll('_', '/')))) };
const isCase = i => !!i.setup && !i.prep && !i.exam && !i.bonus;
export const GROUPS = [...practiceChapters.filter(c => !c.bonus).map(c => ({ title: c.title, items: c.items })), { srv: true, items: serverChapters.flatMap(c => c.items).filter(isCase) }], CASES = GROUPS.flatMap(g => g.items), KNOWN = new Set(CASES.map(i => i.id));

// ---- the record. done: Map id -> { t: time or 0, h: solved with hints, log: commands }
export const pack = (name, done) => { const d = {}, u = []; for (const [id, x] of done) { (d[x.t ? Math.floor(x.t / DAY) : 0] ??= []).push(id); if (x.t && !x.h) u.push(id); } return b64.to(JSON.stringify({ v: 1, n: name, d, u })); };
export function unpack(code) {
  try {
    const o = JSON.parse(b64.from(String(code).slice(0, 12000))); if (o?.v !== 1 || typeof o.d !== 'object' || !o.d) return null; const done = new Map(), now = Date.now() + 2 * DAY, u = new Set(Array.isArray(o.u) ? o.u : []);
    for (const [d, l] of Object.entries(o.d)) { const t = +d * DAY; if (!Number.isInteger(+d) || (t && t < Date.UTC(2026, 0, 1)) || t > now || !Array.isArray(l)) continue; for (const id of l) if (KNOWN.has(id)) done.set(id, { t: t ? t + DAY / 2 : 0, h: !u.has(id) }); }
    return done.size ? { name: String(o.n ?? '').trim().slice(0, 40), done } : null;
  } catch { return null; }
}
const SAMPLE = [['pr-lost-found', 0], ['pr-script-wont-run', 0], ['pr-sleeping-web', 1], ['pr-runaway', 2, 1], ['pr-nightly-backup', 4], ['pr-office-ssh', 5], ['pr-port-conflict', 5], ['pr-team-folder', 8], ['pr-netplan-typo', 9, 1], ['pr-lock-front-door', 11], ['sa-sc-reboot', 14], ['dp-sc-502', 16], ['se-sc-harden', 19], ['dp-sc-restore', 22], ['ppl-sc-rights', 23], ['pr-sc-oncall', 26]];
export const sample = () => ({ name: 'Sam Example', done: new Map(SAMPLE.map(([id, d, h]) => { const it = CASES.find(i => i.id === id), log = it.solution ?? it.stageHints.flatMap(s => [...s.at(-1).matchAll(/`([^`]+)`/g)].map(m => m[1]).filter(c => /\s/.test(c))); return [id, { t: Date.UTC(2026, 10, 30, 15) + d * DAY, h: !!h, log }]; })) });

/** What a solved scenario means, as a line for a résumé. The tickets carry their own. */
export const resume = (P, i, l) => P.res[i.id] ?? (i.ticket ? trp(i.id, l)?.r ?? i.res : '');
const date = (t, l) => new Date(t).toLocaleDateString(l === 'en' ? 'en-GB' : l === 'la' ? 'la' : l, { day: 'numeric', month: 'long', year: 'numeric' });
export function recordHtml(P, l, kind, d, title, parts = '') {
  const L = CASES.filter(i => d.done.has(i.id)), t = L.map(i => d.done.get(i.id).t).filter(Boolean), free = L.filter(i => d.done.get(i.id).t && !d.done.get(i.id).h).length;
  const when = !t.length ? '' : date(Math.min(...t), l) === date(Math.max(...t), l) ? fill(P.r.on, { a: date(t[0], l) }) : fill(P.r.from, { a: date(Math.min(...t), l), b: date(Math.max(...t), l) });
  const top = { own: '', sample: `<p class="wnote"><b>${esc(fill(P.r.sample, { name: d.name }))}</b></p>`, shared: `<p class="wnote"><b>${esc(P.r.shared)}</b> <a href="#employers">${esc(P.r.check)}</a></p>` }[kind];
  return `${top}<article class="work"><p class="wlab">${esc(P.r.title)}</p><h2>${esc(d.name || P.r.noName)}</h2><p class="wsum">${esc(fill(P.r.sum, { n: L.length, all: CASES.length }))}${when ? `, ${esc(when)}` : ''}.${free ? ` ${esc(fill(P.r.noHints, { n: free }))}.` : ''}</p>
  <h3>${esc(P.r.what)}</h3><p>${esc(P.r.text)}</p>
  ${GROUPS.map(g => { const m = g.items.filter(i => d.done.has(i.id)); return m.length ? `<h3>${esc(g.srv ? P.r.srv : g.title[l] ?? g.title.en)}</h3><ul class="jobs">${m.map(i => { const x = d.done.get(i.id); return `<li><b>${esc(resume(P, i, l))}</b><span class="jd">${esc(title(i))}${x.t ? ` · ${esc(date(x.t, l))}` : ''}${x.t && !x.h ? ` · ${esc(P.r.unaided)}` : ''}</span>${x.log?.length ? `<details><summary>${esc(P.r.cmds)}</summary><pre>${esc(x.log.join('\n'))}</pre></details>` : ''}</li>`; }).join('')}</ul>` : ''; }).join('')}
  ${parts}<p class="wfine">${esc(P.r.note)} <span dir="ltr">jmayo-dev.com/linux-lab/#employers</span></p></article>`;
}
export function employersHtml(P, l, title) {
  const list = a => a.map(([b, t]) => `<li><b>${esc(b)}</b> ${esc(t)}</li>`).join('');
  return `<article class="work"><p class="wlab">${esc(P.emp)}</p><h2>${esc(P.e.h)}</h2><p class="wsum">${esc(fill(P.e.lead, { n: CASES.length }))}</p><p class="wbtn"><button type="button" class="wmain" id="etry">${esc(P.e.tryIt)}</button> <a class="wquiet" href="#sample">${esc(P.e.sample)}</a></p><p>${esc(P.e.tryNote)}</p>
  <h3>${esc(P.e.yesH)}</h3><ul>${list(P.e.yes)}</ul><h3>${esc(P.e.noH)}</h3><ul>${list(P.e.no)}</ul><h3>${esc(P.e.howH)}</h3><ol>${list(P.e.how)}</ol>
  <h3>${esc(P.e.listH)}</h3>${GROUPS.map(g => `<h4>${esc(g.srv ? P.r.srv : g.title[l] ?? g.title.en)}</h4><ul class="tight">${g.items.map(i => `<li>${esc(resume(P, i, l))} <span class="jd">${esc(title(i))}</span></li>`).join('')}</ul>`).join('')}<p class="wfine">${esc(P.e.by)}</p></article>`;
}
const PERM = [['7', 'rwx'], ['6', 'rw-'], ['5', 'r-x'], ['4', 'r--'], ['0', '---']], SIG = ['1 HUP', '2 INT', '9 KILL', '15 TERM', '19 / 18 STOP / CONT'], EXIT = ['0', '1', '2', '126', '127', '130', '137'], PORT = [['22', 'SSH'], ['53', 'DNS'], ['67 / 68', 'DHCP'], ['80 / 443', 'HTTP / HTTPS'], ['3306 / 5432', 'MySQL / PostgreSQL'], ['9090 / 3000', 'Prometheus / Grafana']];
export function guideHtml(P, l, tab) {
  const g = P.g, rows = (r, h) => r.map(x => `<tr>${x.map((c, i) => i ? `<td${h && i > 1 ? ` data-h="${esc(h[i])}"` : ''}>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join(''), table = (head, r) => `<div class="tw" tabindex="0" role="region" aria-label="${esc(head?.[0] ?? '')}"><table${head ? ' class="st"' : ''}>${head ? `<thead><tr>${head.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows(r, head)}</tbody></table></div>`, find = `<label class="gfind"><span class="gsr">${esc(g.search)}</span><input id="gfind" type="search" placeholder="${esc(g.search)}" autocomplete="off" autocapitalize="off" spellcheck="false"></label>`, none = `<p id="gnone" hidden>${esc(g.none)}</p>`;
  const body = [
    () => `<p>${line(g.lead)}</p>${find}${table(g.cols, Object.entries(MAN).map(([c, m]) => [`<code>${esc(c)}</code>`, esc(trm(c, l)?.what ?? m.what), m.examples?.[0] ? `<code>${esc(m.examples.at(-1))}</code>` : '']))}${none}`,
    () => `<h3>${esc(g.h[0])}</h3>${table(null, PERM.map(([n, r], i) => [n, `<code>${r}</code>`, esc(g.perm[i])]))}<p>${line(g.permNote)}</p><h3>${esc(g.h[1])}</h3>${table(null, SIG.map((s, i) => [s, line(g.sig[i])]))}<h3>${esc(g.h[2])}</h3>${table(null, EXIT.map((s, i) => [s, line(g.exit[i])]))}<h3>${esc(g.h[3])}</h3>${table(null, PORT.map(([n, s], i) => [n, s, esc(g.ports[i])]))}<h3>${esc(g.h[4])}</h3><p>${line(g.cron)}</p>`,
    () => `<p>${esc(g.pLead)}</p>${find}${table(g.pCols, g.p.map(([a, b, c]) => [esc(a), `<b>${esc(b)}</b>`, esc(c)]))}${none}`,
  ][tab]();
  return `<article class="work wide"><h2>${esc(P.guide)}</h2><nav class="gtabs" aria-label="${esc(P.guide)}">${g.tabs.map((t, i) => `<a href="#guide/${i + 1}"${i === tab ? ' aria-current="page"' : ''}>${esc(t)}</a>`).join('')}</nav>${body}</article>`;
}

// ---- interview practice, the exam, and the page for native speakers
const ASK = ['pr-port-conflict', 'ppl-sc-shop', 'ppl-sc-rights', 'dp-sc-release', 'pr-sc-oncall', 'pr-nightly-backup', 'pr-security-report', 'pr-fresh-server'];
export const interviewHtml = (P, title) => `<article class="work"><p class="wlab">${esc(P.iv.title)}</p><h2>${esc(P.iv.h)}</h2><p class="wsum">${esc(P.iv.lead)}</p>${P.iv.q.map(([q, w, a], i) => `<section class="iq"><h3>${i + 1}. ${esc(q)}</h3><details><summary>${esc(P.iv.want)}</summary><p>${line(w)}</p></details><details><summary>${esc(P.iv.strong)}</summary><p>${line(a)}</p><p class="jd">${esc(P.iv.go)} ${esc(title(CASES.find(c => c.id === ASK[i])))}</p></details></section>`).join('')}<h3>${esc(P.iv.honest)}</h3><p>${esc(P.iv.honestText)}</p></article>`;
// The areas and percentages of CompTIA Linux+ (XK0-006), checked on that day on the pages of CompTIA. [area, percent, how much of it is here, chapters]
const EXAM = { name: 'CompTIA Linux+ (XK0-006)', url: 'https://www.comptia.org/en/certifications/linux/', day: Date.UTC(2026, 11, 31, 12), areas: [['System Management', 23, 2, ['files-text', 'processes', 'netadv', 'srv-backup']], ['Services and User Management', 20, 2, ['users-perms', 'srv-core', 'srv-containers']], ['Security', 18, 2, ['remote', 'srv-security']], ['Automation, Orchestration, and Scripting', 17, 2, ['scripting', 'srv-automation']], ['Troubleshooting', 22, 3, ['troubleshoot', 'srv-monitor']]] };
const COURSE = [...chapters, ...serverChapters], named = (c, l) => c.title[l] ?? c.title.en;
export const examHtml = (P, l, done) => `<article class="work"><p class="wlab">${esc(P.ex.title)}</p><h2>${esc(P.ex.h)}</h2><p class="wsum">${esc(P.ex.lead)}</p><p>${esc(fill(P.ex.note, { d: date(EXAM.day, l) }))} <a href="${EXAM.url}" target="_blank" rel="noopener noreferrer">${esc(P.ex.page)}</a></p><h3>${EXAM.name}</h3><div class="tw" tabindex="0" role="region" aria-label="${EXAM.name}"><table class="st"><thead><tr>${P.ex.cols.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${EXAM.areas.map(([a, p, f, k], i) => { const cs = k.map(id => COURSE.find(c => c.id === id)), all = cs.flatMap(c => c.items).filter(x => !x.reading); return `<tr><th scope="row"><span lang="en">${a}</span><br><span class="jd">${p}% ${esc(P.ex.of)}</span></th><td><span class="fit f${f}" aria-hidden="true"><i></i><i></i><i></i></span><b>${esc(P.ex.fit[f])}.</b> ${esc(P.ex.areas[i])}</td><td>${cs.map(c => esc(named(c, l))).join('<br>')}<br><span class="jd">${all.filter(x => done.has(x.id)).length}/${all.length}</span></td></tr>`; }).join('')}</tbody></table></div><h3>${esc(P.ex.add)}</h3><p>${esc(P.ex.addText)}</p></article>`;
/** Everything that a page in this language needs */
export const loadAll = l => Promise.all([loadPages(l), loadTexts(l), loadServer(l)]);
/** Every text of a lesson, as [English, translation] */
export function pairs(it, l) {
  const s = trs(it.id, l), p = it.practice ? trp(it.id, l) : null, r = it.reading ? trr(it.id, l) : null, o = [[it.title, s?.t ?? p?.t ?? r?.t ?? tr(it.id, 'title', l)], [it.body, s?.b ?? p?.b ?? r?.b ?? trb(it.id, l)]], add = (a, b) => (Array.isArray(a) ? a : [a]).forEach((x, i) => o.push([x, Array.isArray(a) ? b?.[i] : b]));
  if (it.task) add(it.task, s?.k ?? tr(it.id, 'task', l)); if (it.tasks) add(it.tasks.map(t => t.text), s?.g ?? p?.s ?? trx(it.id, l)); if (it.stageHints) it.stageHints.forEach((h, i) => add(h, p?.h?.[i])); else if (!it.solution) { const h = trh(it.id, l); if (it.hints) add(it.hints, h); else if (it.hint && h) add(it.hint, h); }
  if (it.ticket && it.talk) { const x = it.talk.steps[0], q = p?.q; add(it.talk.who, q?.[0]); add(x.say, q?.[1]); x.opts.forEach((a, k) => { add(a.t, q?.[k + 2]?.[0]); add(a.note, q?.[k + 2]?.[1]); }); }
  for (const [i, x] of (it.ticket ? [] : it.talk?.steps ?? []).entries()) { const t = s?.s?.[i]; if (x.say) add(x.say, t?.[0]); x.opts.forEach((a, k) => { add(a.t, t?.[k + 1]?.[0]); if (a.re) add(a.re, t?.[k + 1]?.[1]); if (a.note) add(a.note, t?.[k + 1]?.[2]); }); }
  for (const q of it.questions ?? []) { const t = trq(q.id, l); add(q.s, t?.s); if (t?.o) add(q.o, t.o); } if (it.ticket) { add(it.direction, p?.d); add(it.debrief, p?.w); add(it.res, p?.r); }
  const plain = t => t && String(t).replace(/<\/?code>/g, '`').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&'); // the oldest lessons are written in HTML
  return o.filter(x => x[0]).map(x => x.map(plain));
}
const ALL = [...COURSE, ...practiceChapters];
export const translateHtml = (P, l, n) => l === 'en' ? `<article class="work"><h2>${esc(P.tl.title)}</h2><p>${esc(P.tl.english)}</p></article>` : `<article class="work wide"><h2>${esc(P.tl.title)}</h2><p class="wsum">${esc(P.tl.lead)}</p><p><label for="tlch">${esc(P.tl.chapter)}</label> <select id="tlch">${ALL.map((c, i) => `<option value="${i + 1}"${i === n ? ' selected' : ''}>${esc(named(c, l))}</option>`).join('')}</select></p>${ALL[n].items.map(it => `<section class="tl"><h3>${esc(pairs(it, l)[0][1] ?? it.title)}</h3>${pairs(it, l).map(([a, b]) => `<div class="tlrow"><p lang="en">${line(a)}</p><p>${b ? line(b) : `<i>${esc(P.tl.missing)}</i>`}</p></div>`).join('')}<p><button type="button" class="wquiet tlrep" data-id="${esc(it.id)}">${esc(P.tl.report)}</button></p></section>`).join('')}</article>`;

/** root: the element; env: { lang(), user(), done(): Map, courses(): html, title(item), onTry(), onOpen(), onClose() } */
export function createPages(root, env) {
  const say = t => { const m = root.querySelector('#wmsg'); if (m) m.textContent = t; };
  const copy = async (P, t, ok) => { try { await navigator.clipboard.writeText(t); say(ok); } catch { say(P.noCopy); } };
  async function show() {
    const [kind, arg] = location.hash.slice(1).split('/'); if (!['record', 'sample', 'shared', 'employers', 'guide', 'interview', 'exams', 'translate'].includes(kind)) { if (!root.hidden) { root.hidden = true; root.innerHTML = ''; document.title = 'Linux Lab'; env.onClose(); } return; }
    const l = env.lang(), P = await loadPages(l); await loadTexts(l); if (['interview', 'translate'].includes(kind)) await loadServer(l); if (location.hash.slice(1).split('/')[0] !== kind) return; const back = `<p class="wbtn"><a class="wquiet" href="#">${esc(P.back)}</a></p><p id="wmsg" role="status"></p>`, more = kind === 'employers' ? '' : `<a class="wquiet" href="#employers">${esc(P.emp)}</a>`; let html = '';
    if (kind === 'guide') html = guideHtml(P, l, Math.max(0, Math.min(2, (+arg || 1) - 1)));
    else if (kind === 'interview') html = interviewHtml(P, env.title); else if (kind === 'exams') html = examHtml(P, l, env.ids()); else if (kind === 'translate') html = translateHtml(P, l, Math.max(0, Math.min(ALL.length - 1, (+arg || 1) - 1)));
    else if (kind === 'employers') html = employersHtml(P, l, env.title);
    else if (kind === 'sample') html = recordHtml(P, l, 'sample', sample(), env.title);
    else if (kind === 'shared') { const d = unpack(arg); html = d ? recordHtml(P, l, 'shared', d, env.title) : `<article class="work"><h2>${esc(P.rec)}</h2><p>${esc(P.r.bad)}</p></article>`; }
    else { const done = env.done(); html = done.size ? recordHtml(P, l, 'own', { name: env.user(), done }, env.title, env.courses(P)) + `<p class="wbtn"><button type="button" class="wmain" id="wprint">${esc(P.r.print)}</button> <button type="button" class="wquiet" id="wtext">${esc(P.r.text2)}</button> <button type="button" class="wquiet" id="wlink">${esc(P.r.link)}</button></p>` : `<article class="work"><h2>${esc(P.rec)}</h2><p>${esc(P.r.empty)}</p></article>`; }
    env.onOpen(); root.innerHTML = html + back.replace('</a></p>', `</a> ${more}</p>`); root.hidden = false; document.title = `${{ guide: P.guide, employers: P.emp, interview: P.iv.title, exams: P.ex.title, translate: P.tl.title }[kind] ?? P.rec} · Linux Lab`; scrollTo({ top: 0 });
    root.querySelector('#tlch')?.addEventListener('change', e => { location.hash = 'translate/' + e.target.value; }); for (const b of root.querySelectorAll('.tlrep')) b.onclick = () => env.report({ id: b.dataset.id, title: b.closest('section').querySelector('h3').textContent, lang: l, kind: 'translation' });
    root.querySelector('#etry')?.addEventListener('click', () => { location.hash = ''; env.onTry(); });
    root.querySelector('#wprint')?.addEventListener('click', () => print());
    root.querySelector('#wtext')?.addEventListener('click', () => copy(P, `Linux Lab: ${fill(P.r.sum, { n: env.done().size, all: CASES.length })} (jmayo-dev.com/linux-lab/#employers)\n` + CASES.filter(i => env.done().has(i.id)).map(i => `- ${resume(P, i, l)}`).join('\n'), P.copied));
    root.querySelector('#wlink')?.addEventListener('click', () => copy(P, `${location.origin}${location.pathname}#shared/${pack(env.user(), env.done())}`, P.r.linkOk));
    root.querySelector('#gfind')?.addEventListener('input', e => { const w = e.target.value.toLowerCase().trim().split(/\s+/); let n = 0; for (const r of root.querySelectorAll('tbody tr')) { r.hidden = !w.every(q => r.textContent.toLowerCase().includes(q)); n += !r.hidden; } root.querySelector('#gnone').hidden = n > 0; });
  }
  addEventListener('hashchange', show); return { show, open: () => !root.hidden };
}
/** How much of the two courses is done, for the record. */
export const courseHtml = (P, l, done) => { const row = (t, c) => { const all = c.flatMap(x => x.items).filter(i => !i.reading), n = all.filter(i => done.has(i.id)).length; return n ? `<li><b>${esc(t)}</b>: ${esc(fill(P.r.lessons, { n, all: all.length }))}</li>` : ''; }; const h = row('Linux', chapters) + row(P.r.srv, serverChapters); return h ? `<h3>${esc(P.r.course)}</h3><ul>${h}</ul>` : ''; };

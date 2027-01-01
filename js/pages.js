/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The pages beside the courses: the work record (your own, a sample, or one shared by a link), the page for employers
// and the field guide. They are opened by the part of the address after the #, and their texts are fetched on demand.
import { MAN } from './man.js?v=20270101023336';
import { trm, loadTexts } from './i18n-texts.js?v=20270101023336';
import { chapters } from './chapters.js?v=20270101023336';
import { serverChapters } from './servercourse.js?v=20270101023336';
import { practiceChapters } from './practice.js?v=20270101023336';

const LOAD = { en: () => import('./i18n-pages-en.js?v=20270101023336'), es: () => import('./i18n-pages-es.js?v=20270101023336'), de: () => import('./i18n-pages-de.js?v=20270101023336'), la: () => import('./i18n-pages-la.js?v=20270101023336'), th: () => import('./i18n-pages-th.js?v=20270101023336'), ja: () => import('./i18n-pages-ja.js?v=20270101023336'), zh: () => import('./i18n-pages-zh.js?v=20270101023336') };
const T = {}; let last = null;
/** The texts of a language. English is the way out when a file could not be fetched. */
export const loadPages = async l => { if (!T[l]) try { T[l] = (await LOAD[l]()).default; } catch { if (l !== 'en') return loadPages('en'); throw new Error('no texts'); } last = T[l]; return T[l]; };
export const pageText = l => T[l] ?? T.en ?? last;

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const line = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>'), fill = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => o[k] ?? m);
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

const date = (t, l) => new Date(t).toLocaleDateString(l === 'en' ? 'en-GB' : l === 'la' ? 'la' : l, { day: 'numeric', month: 'long', year: 'numeric' });
export function recordHtml(P, l, kind, d, title, parts = '') {
  const L = CASES.filter(i => d.done.has(i.id)), t = L.map(i => d.done.get(i.id).t).filter(Boolean), free = L.filter(i => d.done.get(i.id).t && !d.done.get(i.id).h).length;
  const when = !t.length ? '' : date(Math.min(...t), l) === date(Math.max(...t), l) ? fill(P.r.on, { a: date(t[0], l) }) : fill(P.r.from, { a: date(Math.min(...t), l), b: date(Math.max(...t), l) });
  const top = { own: '', sample: `<p class="wnote"><b>${esc(fill(P.r.sample, { name: d.name }))}</b></p>`, shared: `<p class="wnote"><b>${esc(P.r.shared)}</b> <a href="#employers">${esc(P.r.check)}</a></p>` }[kind];
  return `${top}<article class="work"><p class="wlab">${esc(P.r.title)}</p><h2>${esc(d.name || P.r.noName)}</h2><p class="wsum">${esc(fill(P.r.sum, { n: L.length, all: CASES.length }))}${when ? `, ${esc(when)}` : ''}.${free ? ` ${esc(fill(P.r.noHints, { n: free }))}.` : ''}</p>
  <h3>${esc(P.r.what)}</h3><p>${esc(P.r.text)}</p>
  ${GROUPS.map(g => { const m = g.items.filter(i => d.done.has(i.id)); return m.length ? `<h3>${esc(g.srv ? P.r.srv : g.title[l] ?? g.title.en)}</h3><ul class="jobs">${m.map(i => { const x = d.done.get(i.id); return `<li><b>${esc(P.res[i.id])}</b><span class="jd">${esc(title(i))}${x.t ? ` · ${esc(date(x.t, l))}` : ''}${x.t && !x.h ? ` · ${esc(P.r.unaided)}` : ''}</span>${x.log?.length ? `<details><summary>${esc(P.r.cmds)}</summary><pre>${esc(x.log.join('\n'))}</pre></details>` : ''}</li>`; }).join('')}</ul>` : ''; }).join('')}
  ${parts}<p class="wfine">${esc(P.r.note)} <span dir="ltr">jmayo-dev.com/linux-lab/#employers</span></p></article>`;
}
export function employersHtml(P, l, title) {
  const list = a => a.map(([b, t]) => `<li><b>${esc(b)}</b> ${esc(t)}</li>`).join('');
  return `<article class="work"><p class="wlab">${esc(P.emp)}</p><h2>${esc(P.e.h)}</h2><p class="wsum">${esc(fill(P.e.lead, { n: CASES.length }))}</p><p class="wbtn"><button type="button" class="wmain" id="etry">${esc(P.e.tryIt)}</button> <a class="wquiet" href="#sample">${esc(P.e.sample)}</a></p><p>${esc(P.e.tryNote)}</p>
  <h3>${esc(P.e.yesH)}</h3><ul>${list(P.e.yes)}</ul><h3>${esc(P.e.noH)}</h3><ul>${list(P.e.no)}</ul><h3>${esc(P.e.howH)}</h3><ol>${list(P.e.how)}</ol>
  <h3>${esc(P.e.listH)}</h3>${GROUPS.map(g => `<h4>${esc(g.srv ? P.r.srv : g.title[l] ?? g.title.en)}</h4><ul class="tight">${g.items.map(i => `<li>${esc(P.res[i.id])} <span class="jd">${esc(title(i))}</span></li>`).join('')}</ul>`).join('')}<p class="wfine">${esc(P.e.by)}</p></article>`;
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

/** root: the element; env: { lang(), user(), done(): Map, courses(): html, title(item), onTry(), onOpen(), onClose() } */
export function createPages(root, env) {
  const say = t => { const m = root.querySelector('#wmsg'); if (m) m.textContent = t; };
  const copy = async (P, t, ok) => { try { await navigator.clipboard.writeText(t); say(ok); } catch { say(P.noCopy); } };
  async function show() {
    const [kind, arg] = location.hash.slice(1).split('/'); if (!['record', 'sample', 'shared', 'employers', 'guide'].includes(kind)) { if (!root.hidden) { root.hidden = true; root.innerHTML = ''; document.title = 'Linux Lab'; env.onClose(); } return; }
    const l = env.lang(), P = await loadPages(l); await loadTexts(l); if (location.hash.slice(1).split('/')[0] !== kind) return; const back = `<p class="wbtn"><a class="wquiet" href="#">${esc(P.back)}</a></p><p id="wmsg" role="status"></p>`, more = kind === 'employers' ? '' : `<a class="wquiet" href="#employers">${esc(P.emp)}</a>`; let html = '';
    if (kind === 'guide') html = guideHtml(P, l, Math.max(0, Math.min(2, (+arg || 1) - 1)));
    else if (kind === 'employers') html = employersHtml(P, l, env.title);
    else if (kind === 'sample') html = recordHtml(P, l, 'sample', sample(), env.title);
    else if (kind === 'shared') { const d = unpack(arg); html = d ? recordHtml(P, l, 'shared', d, env.title) : `<article class="work"><h2>${esc(P.rec)}</h2><p>${esc(P.r.bad)}</p></article>`; }
    else { const done = env.done(); html = done.size ? recordHtml(P, l, 'own', { name: env.user(), done }, env.title, env.courses(P)) + `<p class="wbtn"><button type="button" class="wmain" id="wprint">${esc(P.r.print)}</button> <button type="button" class="wquiet" id="wtext">${esc(P.r.text2)}</button> <button type="button" class="wquiet" id="wlink">${esc(P.r.link)}</button></p>` : `<article class="work"><h2>${esc(P.rec)}</h2><p>${esc(P.r.empty)}</p></article>`; }
    env.onOpen(); root.innerHTML = html + back.replace('</a></p>', `</a> ${more}</p>`); root.hidden = false; document.title = `${{ guide: P.guide, employers: P.emp }[kind] ?? P.rec} · Linux Lab`; scrollTo({ top: 0 });
    root.querySelector('#etry')?.addEventListener('click', () => { location.hash = ''; env.onTry(); });
    root.querySelector('#wprint')?.addEventListener('click', () => print());
    root.querySelector('#wtext')?.addEventListener('click', () => copy(P, `Linux Lab: ${fill(P.r.sum, { n: env.done().size, all: CASES.length })} (jmayo-dev.com/linux-lab/#employers)\n` + CASES.filter(i => env.done().has(i.id)).map(i => `- ${P.res[i.id]}`).join('\n'), P.copied));
    root.querySelector('#wlink')?.addEventListener('click', () => copy(P, `${location.origin}${location.pathname}#shared/${pack(env.user(), env.done())}`, P.r.linkOk));
    root.querySelector('#gfind')?.addEventListener('input', e => { const w = e.target.value.toLowerCase().trim().split(/\s+/); let n = 0; for (const r of root.querySelectorAll('tbody tr')) { r.hidden = !w.every(q => r.textContent.toLowerCase().includes(q)); n += !r.hidden; } root.querySelector('#gnone').hidden = n > 0; });
  }
  addEventListener('hashchange', show); return { show, open: () => !root.hidden };
}
/** How much of the two courses is done, for the record. */
export const courseHtml = (P, l, done) => { const row = (t, c) => { const all = c.flatMap(x => x.items).filter(i => !i.reading), n = all.filter(i => done.has(i.id)).length; return n ? `<li><b>${esc(t)}</b>: ${esc(fill(P.r.lessons, { n, all: all.length }))}</li>` : ''; }; const h = row('Linux', chapters) + row(P.r.srv, serverChapters); return h ? `<h3>${esc(P.r.course)}</h3><ul>${h}</ul>` : ''; };

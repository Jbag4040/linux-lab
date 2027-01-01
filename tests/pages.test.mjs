/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The pages beside the courses: every language has the same texts as English, every scenario has a line for a résumé,
// and a shared link gives back exactly what was put in, even if somebody has cut it or typed it.
import { LANGS } from '../js/i18n.js';
import { serverChapters } from '../js/servercourse.js';
let bad = 0; const no = (...m) => { bad++; console.log('FAIL', ...m); }, is = (c, m) => { if (!c) no(m); };
globalThis.addEventListener ??= () => {};
const { CASES, pack, unpack, sample, recordHtml, employersHtml, guideHtml, loadPages } = await import('../js/pages.js');
const flat = (o, p = '') => typeof o === 'string' ? [[p, o]] : Object.entries(o).flatMap(([k, v]) => flat(v, p + '.' + k));
const en = await loadPages('en'), E = flat(en), own = { th: /[\u0E00-\u0E7F]/, ja: /[\u3040-\u30FF\u4E00-\u9FFF]/, zh: /[\u4E00-\u9FFF]/ }, ticks = s => [...s.matchAll(/`([^`]+)`|\{(\w+)\}/g)].map(m => m[0]).sort().join();
is(CASES.length === 114, `114 scenarios expected, ${CASES.length} found`);
for (const c of CASES) is(en.res[c.id] || c.res, `${c.id} has no line for the record`);
for (const [l] of LANGS) {
  const P = await loadPages(l), F = new Map(flat(P)); if (l !== 'en') is(P !== en, l + ' has no file of its own');
  is(F.size === E.length, `${l}: ${F.size} texts, English has ${E.length}`);
  for (const [k, t] of E) { const x = F.get(k); if (!x?.trim()) { no(l, k, 'is missing'); continue; } if (l === 'en') continue; if (ticks(t) !== ticks(x)) no(l, k, 'commands or placeholders differ'); if (own[l] && x.length > 7 && !own[l].test(x)) no(l, k, 'is not translated:', x); if (t === x && t.length > 18) no(l, k, 'is still English'); }
  const title = i => i.title?.[l] ?? i.title?.en ?? i.title, html = [recordHtml(P, l, 'sample', sample(), title), employersHtml(P, l, title), ...[0, 1, 2].map(t => guideHtml(P, l, t))];
  for (const h of html) if (/undefined|\[object|NaN|Invalid|\{\w+\}/.test(h)) no(l, 'a page shows', h.match(/.{30}(undefined|\[object|NaN|Invalid|\{\w+\}).{20}/)?.[0]);
}
// links
const day = Date.UTC(2026, 11, 5, 12), done = new Map(CASES.map((c, i) => [c.id, { t: i % 5 ? day + i * 36e5 * 5 : 0, h: i % 3 === 0, log: ['xyzzy'] }])), code = pack('Jürgen Müller 山田', done), back = unpack(code);
is(back?.name === 'Jürgen Müller 山田' && back.done.size === CASES.length, 'a link loses something'); is(!atob(code.replaceAll('-', '+').replaceAll('_', '/')).includes('xyzzy'), 'a link carries the commands');
for (const [id, x] of done) { const y = back.done.get(id); if (!!x.t !== !!y.t || (x.t && (Math.floor(x.t / 864e5) !== Math.floor(y.t / 864e5) || x.h !== y.h))) no(id, 'comes back changed'); }
for (const c of ['', 'x', code.slice(0, 80), code + '%', btoa('{"v":1}'), btoa('{"v":1,"d":{"1":["pr-lost-found"]}}'), btoa('{"v":1,"d":{"20800":["nothing"]}}'), btoa('{"v":2,"d":{}}'), btoa('null')]) is(unpack(c) === null, 'a broken link is accepted: ' + c.slice(0, 30));
const evil = unpack(pack('<img src=x onerror=alert(1)>', new Map([[CASES[0].id, { t: day, h: false }]]))); is(!/<img/.test(recordHtml(en, 'en', 'shared', evil, () => '<b>x')), 'a name is not escaped');
const s = sample(); for (const [id, x] of s.done) is(CASES.some(c => c.id === id) && x.log.length > 1, `the sample needs commands for ${id}`);
is(serverChapters.some(c => c.id === 'srv-people'), 'the chapter about difficult customers is missing');
console.log(`pages: ${LANGS.length} languages, ${E.length} texts each, ${CASES.length} scenarios, a full record is a link of ${code.length} characters, ${bad} problems`); process.exitCode = bad ? 1 : 0;

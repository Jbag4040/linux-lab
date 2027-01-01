/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The daily review and the short test: which lessons can stand alone, when they come back, and what two devices make of it.
// Also: every exam area and every interview question leads somewhere, and the page for native speakers shows every text.
import { chapters } from '../js/chapters.js'; import { serverChapters } from '../js/servercourse.js'; import { practiceChapters } from '../js/practice.js';
import { LESSONS, STEPS, TEST, single, due, next, today, mergeReview, open, testable, draw, covered } from '../js/runs.js';
import { createShell } from '../js/shell.js'; import { LANGS } from '../js/i18n.js';
globalThis.addEventListener ??= () => {};
const { loadAll, interviewHtml, examHtml, translateHtml, pairs } = await import('../js/pages.js');
let bad = 0, n = 0; const ok = (c, ...m) => { n++; if (!c) { bad++; console.log('FAIL', ...m); } }, eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), m, JSON.stringify(a));

ok(LESSONS.length > 100, 'too few lessons', LESSONS.length);
for (const it of LESSONS) { const sh = createShell(); sh.setUser('tester'); sh.reset(it.setup); for (const c of ['true', 'whoami', 'ls']) sh.run(c); ok(!it.check(sh.view) || it.id === 'where-am-i' || it.id === 'c3-id', it.id, 'is solved by nothing'); }
const d = today(), A = LESSONS[0].id, B = LESSONS[1].id, C = LESSONS[2].id, all = new Set([A, B, C]);
eq(due(all, { [A]: [0, d + 1], [B]: [1, d - 2], [C]: [1, d - 9] }, d).map(x => x.id), [C, B], 'the longest overdue comes first'); eq(due(new Set([A]), {}, d).map(x => x.id), [A], 'old progress is due'); eq(due(new Set(['midterm', 'r-welcome']), {}, d), [], 'readings and exams do not come back');
let e, l = []; for (let i = 0; i < 7; i++) { e = next(e, 0, true); l.push(e[1]); } eq(l, [...STEPS.slice(1), 90, 90], 'the breaks grow'); eq(next([4, 1], 10, false), [0, 11], 'with help it is tomorrow'); eq(today(new Date(2026, 11, 31, 23, 59).getTime()), today(new Date(2026, 11, 31, 0, 1).getTime()), 'a day is a day');
eq(mergeReview({ a: [1, 5], b: [2, 9] }, { a: [2, 8], b: [1, 3], c: [0, 1], '<x>': [1, 1], d: 'x', e: [1, 'y'] }), { a: [2, 8], b: [2, 9], c: [0, 1] }, 'the later date wins'); for (const x of [null, 5, 'abc', []]) eq(mergeReview({ a: [1, 5] }, x), { a: [1, 5] }, 'nonsense is ignored');
for (const c of [...chapters, ...serverChapters]) if (testable(c, new Set())) { for (let i = 0; i < 20; i++) { const t = draw(c); ok(t.length === TEST && new Set(t).size === TEST && t.every(single), c.id, 'draws a wrong test'); } const m = covered(c); ok(m.length && !m.some(id => { const x = c.items.find(y => y.id === id); return x.exam || x.mc || x.reading; }), c.id, 'marks an exam'); ok(!testable(c, new Set(m)), c.id, 'offers a test that is not needed'); ok(open(c, new Set()).length >= TEST, c.id); }
ok(!testable(serverChapters.find(c => c.id === 'srv-people'), new Set()), 'conversations have no short test');

const everything = [...chapters, ...serverChapters, ...practiceChapters]; let missing = 0, texts = 0;
for (const [l] of LANGS) {
  const [P] = await loadAll(l); const title = i => i.title?.[l] ?? i.title?.en ?? i.title;
  for (const h of [interviewHtml(P, title), examHtml(P, l, new Set([A])), ...everything.map((c, i) => translateHtml(P, l, i))]) { const m = h.replace(/<code>.*?<\/code>/gs, '').match(/.{30}(undefined|\[object|NaN|Invalid Date).{20}/); ok(!m, l, 'a page shows', m?.[0]); }
  ok((interviewHtml(P, title).match(/class="iq"/g) ?? []).length === 8, l, 'eight questions'); if (l === 'en') continue;
  for (const it of everything.flatMap(c => c.items)) for (const [a, b] of pairs(it, l)) { texts++; if (!b) { missing++; if (missing < 8) console.log('   no translation:', l, it.id, a.slice(0, 60)); } }
}
ok(missing === 0, missing, 'texts of', texts, 'have no translation');
console.log(`runs: ${LESSONS.length} lessons can come back, ${texts} translated texts on the page for native speakers, ${n} checks, ${bad} problems`); process.exitCode = bad ? 1 : 0;

/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The pass or fail tickets: each starts unsolved, its own solution passes, every tempting wrong way fails, and a loop of
// harmless commands changes nothing. Then the same in the other languages: all texts, and the same commands in them.
import { createShell } from '../js/shell.js'; import { LANGS } from '../js/i18n.js'; import { TICKETS } from '../js/tickets.js'; import { trp, loadTexts } from '../js/i18n-texts.js';
let bad = 0, traps = 0; const no = (...m) => { bad++; console.log('FAIL', ...m); }, own = { th: /[\u0E00-\u0E7F]/, ja: /[\u3040-\u30FF\u4E00-\u9FFF]/, zh: /[\u4E00-\u9FFF]/ };
const fresh = (it, pick) => { const sh = createShell(); sh.setUser('tester'); sh.reset(it.setup); if (it.talk) sh.view.talk = { steps: it.talk.steps, picks: pick === undefined ? [] : [it.talk.steps[0].opts.findIndex(o => o.v === pick)] }; return sh; }, marks = (it, sh) => it.tasks.map(t => { try { return t.check(sh.view) ? 1 : 0; } catch (e) { return 'E(' + e.message + ')'; } }).join(''), run = (sh, l) => l.map(c => { const r = sh.run(c.replaceAll('{user}', 'tester')); return [c, typeof r === 'string' ? r : JSON.stringify(r)]; });
const ids = new Set();
for (const it of TICKETS) {
  if (ids.has(it.id)) no(it.id, 'twice'); ids.add(it.id);
  let sh = fresh(it); if (marks(it, sh).includes('E')) no(it.id, 'a check crashes at the start', marks(it, sh)); if (it.check(sh.view)) no(it.id, 'is solved at the start'); run(sh, ['ls', 'whoami', 'true']); if (it.check(sh.view)) no(it.id, 'is solved by nothing');
  if (it.talk) { if (it.talk.steps.length !== 1 || it.talk.steps[0].opts.map(o => o.v).sort().join() !== '0,1,2') no(it.id, 'needs one good, one acceptable and one harmful answer'); sh = fresh(it, 0); run(sh, it.solution); if (it.check(sh.view)) no(it.id, 'a harmful answer passes'); sh = fresh(it); run(sh, it.solution); if (it.check(sh.view)) no(it.id, 'passes without an answer'); sh = fresh(it, 1); run(sh, it.solution); if (!it.check(sh.view)) no(it.id, 'an acceptable answer fails'); sh = fresh(it, 2); if (it.check(sh.view)) no(it.id, 'talking alone passes'); }
  const out = run(sh, it.solution); if (!it.check(sh.view)) no(it.id, 'the solution does not pass', marks(it, sh), out.slice(-5)); if (sh.view.unknown.length) no(it.id, 'the solution uses an unknown command', sh.view.unknown);
  if (!it.traps?.length) no(it.id, 'has no wrong way'); for (const t of it.traps) { traps++; sh = fresh(it, it.talk && t.talk !== false ? 2 : undefined); run(sh, t); if (it.check(sh.view)) no(it.id, 'a wrong way passes:', t); }
  for (const t of it.tasks) if (/</.test(t.text)) no(it.id, '"<" in a text');
}
if (process.argv[2] !== 'en') {
  const ticks = s => [...String(s).matchAll(/`([^`]+)`/g)].map(m => m[1]).sort().join('|');
  for (const [l] of LANGS) { if (l === 'en') continue; await loadTexts(l);
    for (const it of TICKETS) { const t = trp(it.id, l); if (!t) { no(l, it.id, 'no translation'); continue; } const pairs = [[it.title, t.t], [it.body, t.b], [it.direction, t.d], [it.debrief, t.w], [it.res, t.r], ...it.tasks.map((x, i) => [x.text, t.s?.[i]])]; if (it.talk) { const x = it.talk.steps[0], q = t.q ?? []; if (q.length !== 5) no(l, it.id, 'the conversation is not complete'); pairs.push([it.talk.who, q[0]], [x.say, q[1]], ...x.opts.flatMap((o, i) => [[o.t, q[i + 2]?.[0]], [o.note, q[i + 2]?.[1]]])); } else if (t.q) no(l, it.id, 'has a conversation that English does not have'); if (t.s?.length !== it.tasks.length) no(l, it.id, 'needs', it.tasks.length, 'expectations');
      pairs.forEach(([a, b], i) => { if (!b?.trim()) return no(l, it.id, 'text', i, 'is missing'); if (ticks(a) !== ticks(b)) no(l, it.id, 'commands differ:', ticks(a), '/', ticks(b)); if (a === b) no(l, it.id, 'is still English', a); if (own[l] && !own[l].test(b)) no(l, it.id, 'is not translated', b); if (/<|\u2014/.test(b)) no(l, it.id, 'a character that does not belong there', b); }); } }
}
console.log(`tickets: ${TICKETS.length} tickets, ${traps} tempting wrong ways, ${bad} problems`); process.exitCode = bad ? 1 : 0;

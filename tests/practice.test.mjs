// Checks the practice scenarios without a browser:
//  1. Structure: exactly 20 scenarios, levels in order (easy to difficult), every stage has text and 3 non-empty hints.
//  2. Behaviour: following the hints solves the scenario. For every stage, the commands in its level-3 hint (the
//     back-ticked parts) are run in a fresh lab, one stage after the next, and we check that
//       - no stage is solved before any command is typed,
//       - after stage k's commands, stages 1..k are ticked and stages k+1.. are not,
//       - at the end the whole scenario check passes.
//     A few stages need a different command line than the one printed in the hint (for example a path that contains
//     the learner's own user name); those are listed in OVERRIDE.
//  3. Translations: every scenario has every language, with the same number of stages and hints, and back-ticked
//     commands that are identical to the English ones (commands are never translated).
import { createShell } from '../js/shell.js';
import { PRACTICE, practiceChapters } from '../js/practice.js';
import { LANGS } from '../js/i18n.js';
import { trp } from '../js/i18n-practice.js';

let bad = 0, checked = 0;
const fail = (id, why, extra) => { bad++; console.log('FAIL', id, why, extra ?? ''); };

// Stage commands that cannot be taken from the hint text. { scenarioId: { stageIndex: [commands] } }
const OVERRIDE = {};

// The back-ticked pieces of a level-3 hint, in order. "(or `x`)" alternatives are ignored.
const cmdsOf = hint => [...hint.split(/\((?:or|oder|o|vel)\b/)[0].matchAll(/`([^`]+)`/g)].map(m => m[1]);
const ticks = s => [...String(s).matchAll(/`([^`]+)`/g)].map(m => m[1]);

// ---- 1. Structure
const PARTIAL = !!process.env.PRACTICE_PARTIAL; // while batches are being written, skip the totals
if (!PARTIAL && PRACTICE.length !== 20) fail('all', `expected 20 scenarios, found ${PRACTICE.length}`);
const ids = new Set();
let lastTier = 0;
for (const s of PRACTICE) {
  if (ids.has(s.id)) fail(s.id, 'duplicate id');
  ids.add(s.id);
  if (s.tier < lastTier) fail(s.id, 'levels are not in order of difficulty');
  lastTier = s.tier;
  if (!s.title || !s.body || !s.setup) fail(s.id, 'missing title, body or setup');
  if (s.tasks.length < 2) fail(s.id, 'a scenario needs at least two stages');
  if (s.stageHints.length !== s.tasks.length) fail(s.id, 'hints and stages do not line up');
  s.stageHints.forEach((h, i) => {
    if (h.length !== 3 || h.some(x => !x || !x.trim())) fail(s.id, `stage ${i + 1} must have exactly 3 non-empty hints`);
    if (h.some(x => /</.test(x)) || /</.test(s.tasks[i].text)) fail(s.id, `stage ${i + 1}: do not use "<" in text (it is shown as HTML)`);
  });
}
if (!PARTIAL && (practiceChapters.length !== 4 || practiceChapters.some(c => c.items.length !== 5))) fail('levels', 'expected 4 levels of 5 scenarios');
if (practiceChapters.flatMap(c => c.items).some((s, i) => s !== PRACTICE[i])) fail('levels', 'levels must list the scenarios in the same order');

// ---- 2. Behaviour
for (const s of PRACTICE) {
  const sh = createShell(); sh.setUser('tester'); sh.reset(s.setup);
  const stages = s.tasks, state = () => stages.map(t => { try { return !!t.check(sh.view); } catch { return false; } });
  if (state().some(Boolean)) { fail(s.id, 'a stage is already solved before any command is typed', state()); continue; }
  if (s.check(sh.view)) { fail(s.id, 'the whole scenario is already solved at the start'); continue; }
  for (let k = 0; k < stages.length; k++) {
    const cmds = OVERRIDE[s.id]?.[k] ?? cmdsOf(s.stageHints[k][2]);
    if (!cmds.length) { fail(s.id, `stage ${k + 1}: the level-3 hint has no back-ticked command`); break; }
    const outs = cmds.map(c => sh.run(c));
    const st = state();
    for (let j = 0; j < stages.length; j++) {
      if (j <= k && !st[j]) fail(s.id, `after the commands of stage ${k + 1}, stage ${j + 1} is not ticked`, { cmds, last: outs.slice(-2) });
      if (j > k && st[j]) fail(s.id, `after the commands of stage ${k + 1}, stage ${j + 1} is already ticked (stages must be solved in order)`);
    }
  }
  if (!s.check(sh.view)) fail(s.id, 'after all stages the scenario is still not solved');
  checked++;
}

// ---- 3. Translations
const others = LANGS.map(l => l[0]).filter(l => l !== 'en');
for (const s of PRACTICE) {
  for (const l of others) {
    const t = trp(s.id, l);
    if (!t) { fail(s.id, `no ${l} translation`); continue; }
    if (!t.t || !t.b) fail(s.id, `${l}: title or story missing`);
    if (t.t === s.title && l !== 'la') fail(s.id, `${l}: title is still English`);
    if (t.b === s.body) fail(s.id, `${l}: story is still English`);
    if (!Array.isArray(t.s) || t.s.length !== s.tasks.length) { fail(s.id, `${l}: needs ${s.tasks.length} stage texts`); continue; }
    if (!Array.isArray(t.h) || t.h.length !== s.tasks.length || t.h.some(h => !Array.isArray(h) || h.length !== 3 || h.some(x => !x || !x.trim()))) { fail(s.id, `${l}: needs 3 hints for each of the ${s.tasks.length} stages`); continue; }
    const same = (a, b, where) => { if (JSON.stringify(ticks(a)) !== JSON.stringify(ticks(b))) fail(s.id, `${l}: back-ticked commands differ in ${where}`, { en: ticks(a), tr: ticks(b) }); };
    same(s.body, t.b, 'the story');
    s.tasks.forEach((task, i) => {
      same(task.text, t.s[i], `stage ${i + 1} text`);
      if (t.s[i] === task.text) fail(s.id, `${l}: stage ${i + 1} text is still English`);
      s.stageHints[i].forEach((h, k) => { same(h, t.h[i][k], `stage ${i + 1} hint ${k + 1}`); if (t.h[i][k] === h && k < 2) fail(s.id, `${l}: stage ${i + 1} hint ${k + 1} is still English`); });
    });
    for (const x of [t.t, t.b, ...t.s, ...t.h.flat()]) if (/</.test(x)) fail(s.id, `${l}: "<" in text`);
  }
}

console.log(`practice: ${PRACTICE.length} scenarios, ${checked} solved by following the hints, ${bad} problems`);
process.exit(bad ? 1 : 0);

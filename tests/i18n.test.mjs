/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Checks that nothing in the UI silently renders blank or "undefined" in a non-English language, by comparing
// each language's keys against English rather than opening a browser.
import { LANGS, ui } from '../js/i18n.js';
import { chapters } from '../js/chapters.js';
import { trr } from '../js/i18n-readings.js';

let bad = 0;
const en = ui('en');

for (const [code] of LANGS) {
  if (code === 'en') continue;
  const u = ui(code);
  for (const key of Object.keys(en)) {
    if (!(key in u)) { bad++; console.log('FAIL', code, 'missing UI key', key); }
  }
}

// Every chapter needs a title in every language (falls back to English, but the fallback should be rare, not universal).
for (const c of chapters) {
  for (const [code] of LANGS) {
    if (!c.title[code] && !c.title.en) { bad++; console.log('FAIL', c.id, 'has no title at all'); }
  }
}

// Readings: every one needs a title and a body in every language, with the same number of paragraphs as
// the English original, so a half-finished translation cannot quietly ship as a truncated page.
const paras = t => String(t).split('\n\n').filter(x => x.trim()).length;
const ticks = t => [...String(t).matchAll(/`([^`]+)`/g)].map(m => m[1]);
const readings = chapters.flatMap(c => c.items).filter(x => x.reading);
let rChecked = 0;
for (const x of readings) {
  for (const [code] of LANGS) {
    if (code === 'en') continue;
    const t = trr(x.id, code);
    rChecked++;
    if (!t) { bad++; console.log('FAIL reading', x.id, 'has no', code, 'translation'); continue; }
    if (!t.t || !String(t.t).trim()) { bad++; console.log('FAIL reading', x.id, code, 'has no title'); }
    if (!t.b || !String(t.b).trim()) { bad++; console.log('FAIL reading', x.id, code, 'has no body'); continue; }
    const want = paras(x.body), got = paras(t.b);
    if (got !== want) { bad++; console.log('FAIL reading', x.id, code, `has ${got} paragraphs, English has ${want}`); }
    // Commands, flags and paths are never translated: a learner who follows a reading and types a
    // translated filename would create the wrong file and fail the lesson that comes after it.
    const enCode = [...new Set(ticks(x.body))].sort(), trCode = [...new Set(ticks(t.b))].sort();
    const missing = enCode.filter(c => !trCode.includes(c)), extra = trCode.filter(c => !enCode.includes(c));
    if (missing.length || extra.length) {
      bad++;
      console.log('FAIL reading', x.id, code, 'code spans differ from English |',
        'missing:', missing.join(' ') || '-', '| translated:', extra.join(' ') || '-');
    }
  }
}

console.log(`i18n: ${LANGS.length} languages checked, ${readings.length} readings x ${LANGS.length - 1} translations, ${bad} problems`);
process.exit(bad ? 1 : 0);

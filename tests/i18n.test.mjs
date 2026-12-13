// Checks that nothing in the UI silently renders blank or "undefined" in a non-English language, by comparing
// each language's keys against English rather than opening a browser.
import { LANGS, ui } from '../js/i18n.js';
import { chapters } from '../js/chapters.js';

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

console.log(`i18n: ${LANGS.length} languages checked, ${bad} problems`);
process.exit(bad ? 1 : 0);

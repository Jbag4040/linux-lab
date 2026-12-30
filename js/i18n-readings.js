/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Translations of the readings, keyed by the same id as js/readings.js. Each entry is { t: title, b: body },
// with the body in the same paragraph format: blank line between paragraphs, "## " for a heading, a run of
// "- " lines for a list. Command names, flags and paths are never translated, exactly as in the lessons.
// English is not listed: it lives in readings.js and is what everything falls back to.
// One file per language, because these are long and a single file would be unmanageable.
import { ES } from './i18n-read-es.js?v=20261230191556';
import { DE } from './i18n-read-de.js?v=20261230191556';
import { LA } from './i18n-read-la.js?v=20261230191556';
import { TH } from './i18n-read-th.js?v=20261230191556';
import { JA } from './i18n-read-ja.js?v=20261230191556';
import { ZH } from './i18n-read-zh.js?v=20261230191556';

const BY_LANG = { es: ES, de: DE, la: LA, th: TH, ja: JA, zh: ZH };

export const R = {};
for (const [lang, table] of Object.entries(BY_LANG)) {
  for (const [id, entry] of Object.entries(table)) (R[id] ??= {})[lang] = entry;
}

export const trr = (id, l) => R[id]?.[l] ?? null;

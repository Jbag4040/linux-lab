/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Translations of the practice scenarios, looked up by scenario id: trp(id, lang) -> { t, b, s: [stage texts], h: [[3 hints] per stage] } or null.
import { ES } from './i18n-practice-es.js?v=20261231024710';
import { DE } from './i18n-practice-de.js?v=20261231024710';
import { LA } from './i18n-practice-la.js?v=20261231024710';
import { TH } from './i18n-practice-th.js?v=20261231024710';
import { JA } from './i18n-practice-ja.js?v=20261231024710';
import { ZH } from './i18n-practice-zh.js?v=20261231024710';

const PT = { es: ES, de: DE, la: LA, th: TH, ja: JA, zh: ZH };
export const trp = (id, l) => PT[l]?.[id] ?? null;

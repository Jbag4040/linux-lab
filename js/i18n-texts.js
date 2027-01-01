/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The long translations of the tutorial and of the practice scenarios. A language is fetched when somebody chooses it, and
// until then (or if it cannot be fetched) every function here answers null, and the lab shows English.
//   i18n-course-xx.js   titles, tasks, explanations, hints, exam questions, man pages
//   i18n-read-xx.js     the readings        i18n-practice-xx.js   the practice scenarios        i18n-tickets-xx.js   the pass or fail tickets
// The texts of the buttons (i18n.js) are always there, and the server course has its own files (i18n-server.js).
const LOAD = {
  es: () => [import('./i18n-course-es.js?v=20270101053915'), import('./i18n-read-es.js?v=20270101053915'), import('./i18n-practice-es.js?v=20270101053915'), import('./i18n-tickets-es.js?v=20270101053915')],
  de: () => [import('./i18n-course-de.js?v=20270101053915'), import('./i18n-read-de.js?v=20270101053915'), import('./i18n-practice-de.js?v=20270101053915'), import('./i18n-tickets-de.js?v=20270101053915')],
  la: () => [import('./i18n-course-la.js?v=20270101053915'), import('./i18n-read-la.js?v=20270101053915'), import('./i18n-practice-la.js?v=20270101053915'), import('./i18n-tickets-la.js?v=20270101053915')],
  th: () => [import('./i18n-course-th.js?v=20270101053915'), import('./i18n-read-th.js?v=20270101053915'), import('./i18n-practice-th.js?v=20270101053915'), import('./i18n-tickets-th.js?v=20270101053915')],
  ja: () => [import('./i18n-course-ja.js?v=20270101053915'), import('./i18n-read-ja.js?v=20270101053915'), import('./i18n-practice-ja.js?v=20270101053915'), import('./i18n-tickets-ja.js?v=20270101053915')],
  zh: () => [import('./i18n-course-zh.js?v=20270101053915'), import('./i18n-read-zh.js?v=20270101053915'), import('./i18n-practice-zh.js?v=20270101053915'), import('./i18n-tickets-zh.js?v=20270101053915')],
};
export const TEXT_LANGS = Object.keys(LOAD);
const D = {}, waiting = {};
/** True when the language is there; false when it could not be fetched (it is tried again next time). */
export const loadTexts = l => !LOAD[l] || D[l] ? Promise.resolve(true)
  : (waiting[l] ??= Promise.all(LOAD[l]()).then(([c, r, p, t]) => { const K = l.toUpperCase(); D[l] = { ...c, R: r[K], P: { ...p[K], ...t.default } }; return true; }, () => { delete waiting[l]; return false; }));
export const hasTexts = l => !LOAD[l] || !!D[l];
export const tr = (id, field, l) => D[l]?.T[id]?.[field === 'title' ? 0 : 1] ?? null;
export const trb = (id, l) => D[l]?.B[id] ?? null, trh = (id, l) => D[l]?.H[id] ?? null, trx = (id, l) => D[l]?.X[id] ?? null;
export const trr = (id, l) => D[l]?.R[id] ?? null, trp = (id, l) => D[l]?.P[id] ?? null;
export const trq = (id, l) => D[l]?.MC[id] ?? null, trw = (id, l) => D[l]?.WHY[id] ?? null, trm = (cmd, l) => D[l]?.MAN[cmd] ?? null;

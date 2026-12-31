/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Translations of the Server Administration course. The texts are long, so there is one file per language and only the
// one that is needed is fetched. English lives in the lessons themselves (srv-*.js) and is what everything falls back to.
// Entries: id: { t: title, b: body, k: task, g: goals }.
const LOAD = {
  es: () => import('./i18n-srv-es.js?v=20261231024710'), de: () => import('./i18n-srv-de.js?v=20261231024710'), la: () => import('./i18n-srv-la.js?v=20261231024710'),
  th: () => import('./i18n-srv-th.js?v=20261231024710'), ja: () => import('./i18n-srv-ja.js?v=20261231024710'), zh: () => import('./i18n-srv-zh.js?v=20261231024710'),
};
const R = {}, waiting = {};
export const SERVER_LANGS = Object.keys(LOAD);
/** The translated lesson, or null while it is not there. */
export const trs = (id, l) => R[l]?.[id] ?? null;
/** Resolves to true when the language can be shown; false when its file could not be fetched (it is tried again next time). */
export const loadServer = l => !LOAD[l] || R[l] ? Promise.resolve(true)
  : (waiting[l] ??= LOAD[l]().then(m => { R[l] = m.default; return true; }, () => { delete waiting[l]; return false; }));

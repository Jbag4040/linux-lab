/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// "Something is wrong here": what is stored, what is refused, who can read it, and that the real database creates the table itself.
import { DatabaseSync } from 'node:sqlite';
import { handle } from '../worker/src/worker.js';
import { memStore, d1Store } from '../worker/src/store.js';
let n = 0, bad = 0; const is = (c, m) => { n++; if (!c) { bad++; console.log('FAIL', m); } };
// SQLite itself behind the few calls of D1 that the store uses
const d1 = () => { const db = new DatabaseSync(':memory:'); db.exec('CREATE TABLE attempts (k TEXT PRIMARY KEY, n INTEGER NOT NULL, reset INTEGER NOT NULL)'); return { prepare: q => ({ bind: (...a) => ({ first: async () => db.prepare(q).get(...a) ?? null, run: async () => db.prepare(q).run(...a), all: async () => ({ results: db.prepare(q).all(...a) }) }) }) }; };
for (const [kind, store] of [['memory', memStore()], ['sqlite', d1Store(d1())]]) {
  let now = 1_800_000_000_000; const call = async (path, method, body, key) => { const r = await handle(new Request('http://x' + path, { method, headers: { 'content-type': 'application/json', ...(key ? { authorization: 'Bearer ' + key } : {}) }, body: body ? JSON.stringify(body) : undefined }), store, now, ['*'], 'owner-key'); return { s: r.status, d: await r.json() }; };
  is((await call('/api/admin/reports', 'GET', null, 'owner-key')).d.reports.length === 0, kind + ': empty before the first report');
  is((await call('/api/report', 'POST', { lab: 'linux', item: 'dns', lang: 'de', kind: 'translation', version: '20261231', text: 'Ein Tippfehler: „Adrese“.\u0007', user: 'ada', ip: '1.2.3.4' })).s === 201, kind + ': a report is accepted');
  const [r] = (await call('/api/admin/reports', 'GET', null, 'owner-key')).d.reports;
  is(r.text === 'Ein Tippfehler: „Adrese“.' && r.item === 'dns' && r.kind === 'translation', kind + ': it arrives as it was written'); is(Object.keys(r).sort().join() === 'at,id,item,kind,lab,lang,text,version', kind + ': and nothing else is stored');
  is((await call('/api/admin/reports', 'GET')).s === 404, kind + ': nobody else can read it'); is((await call('/api/admin/reports', 'GET', null, 'guess')).s === 404, kind + ': a wrong key gets nothing');
  for (const b of [null, {}, { lab: 'linux', text: 'x' }, { lab: 'other', text: 'hello there' }, { lab: 'linux', text: '   ' }]) is((await call('/api/report', 'POST', b)).s === 400, kind + ': refused ' + JSON.stringify(b));
  await call('/api/report', 'POST', { lab: 'windows', item: '<b>x</b>#/p-dns', kind: 'hack', text: 'y'.repeat(5000) }); const w = (await call('/api/admin/reports', 'GET', null, 'owner-key')).d.reports[0];
  is(w.text.length === 1000 && w.kind === 'other' && !/[<>]/.test(w.item), kind + ': long and strange input is cut');
  is((await call('/api/admin/reports?id=' + w.id, 'DELETE', null, 'owner-key')).s === 200 && (await call('/api/admin/reports', 'GET', null, 'owner-key')).d.reports.length === 1, kind + ': one can be removed'); is((await call('/api/admin/reports?id=x', 'DELETE', null, 'owner-key')).s === 400, kind + ': a wrong number is refused');
  let last; for (let i = 0; i < 70; i++) last = (await call('/api/report', 'POST', { lab: 'linux', item: 'a', text: 'again and again' })).s; is(last === 429, kind + ': a flood is stopped'); now += 16 * 60e3; is((await call('/api/report', 'POST', { lab: 'linux', item: 'a', text: 'later again' })).s === 201, kind + ': and it opens again');
  await store.pruneReports(5); is((await store.listReports(500)).length <= 5, kind + ': old ones are dropped');
}
console.log(`reports: ${n} checks, ${bad} problems`); process.exitCode = bad ? 1 : 0;

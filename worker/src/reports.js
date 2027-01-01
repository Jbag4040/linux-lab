/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// "Something is wrong here": a learner tells the owner about a mistake in a lesson.
//
// Nobody has to sign in, and no name, address or country is stored: only the lab, the lesson, the language, the version and
// what the person wrote. That also means that nobody can be answered, and the form says so.
// The limit counts reports of everybody together, because anything finer would need to recognize a visitor.
export const MAX_REPORTS = 60;      // per window of 15 minutes, for the whole site
export const KEEP_REPORTS = 2000;   // older ones are dropped
const LABS = ['linux', 'windows'], KINDS = ['wrong', 'unclear', 'broken', 'translation', 'other'];
const clean = (v, n) => String(v ?? '').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, ' ').trim().slice(0, n);

export async function sendReport({ body, store, now, send, no, tooMany, countFail }) {
  if (!body) return no('bad');
  const text = clean(body.text, 1000), lab = body.lab, kind = KINDS.includes(body.kind) ? body.kind : 'other';
  if (!LABS.includes(lab) || text.length < 4) return no('bad');
  if (await tooMany(store, 'reports', now, MAX_REPORTS)) return no('tooMany', 429);
  await countFail(store, 'reports', now);
  const tag = (v, n) => clean(v, n).replace(/[^\w./:#-]/g, '');
  await store.addReport({ at: now, lab, item: tag(body.item, 64), lang: tag(body.lang, 8), kind, version: tag(body.version, 20), text });
  await store.pruneReports(KEEP_REPORTS);
  return send({ ok: true }, 201);
}

// GET: the newest first. DELETE ?id=…: one that has been dealt with. The caller has checked the admin key.
export async function reportAdmin({ method, url, store, send, no }) {
  if (method === 'GET') return send({ reports: await store.listReports(500) });
  const id = Number(url.searchParams.get('id')); if (!Number.isInteger(id) || id < 1) return no('bad');
  await store.deleteReport(id); return send({ ok: true });
}

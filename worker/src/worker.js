/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Linux Lab account API: register, sign in, recover a password, and sync course progress between
// a desktop and a phone. Runs as a Cloudflare Worker in front of a D1 database.
//
// What this stores, and nothing else: a username, a salted hash of a key derived from the password,
// a salted hash of the recovery phrase, the list of lesson ids finished, two timestamps, a country
// code, and for people who asked for a real Linux machine, whether that was approved.
// Separately, and without any link to an account: what somebody writes into "Something is wrong here" (reports.js).
// There is no email address, no name, no IP log, no analytics and no third-party request of any
// kind, so there is nothing here that could be sold to anybody even if somebody wanted to.
//
// The handler is exported separately from the Cloudflare entry point so that tests can drive it
// with an in-memory store and a fixed clock. See tests/auth.test.mjs.

import { sha256hex, randomHex, makeVerifier, checkVerifier, makePhrase, tidyPhrase, sameSecret } from './crypto.js';
import { d1Store } from './store.js';
import { labRoutes, labAdmin, adminOk } from './labs.js';
import { sendReport, reportAdmin } from './reports.js';

const DAY = 86400000;
const SESSION_DAYS = 90;          // how long a sign-in lasts before the password is needed again
const MAX_FAILS = 10;             // failed sign-ins allowed per account per window
const MAX_RECOVER_FAILS = 5;      // recovery is guessed far more rarely, so it gets a tighter limit
const WINDOW = 15 * 60 * 1000;    // the window those counts apply to
const MAX_BODY = 64 * 1024;       // a progress payload is a few kB; anything larger is a mistake or an attack
const MAX_IDS = 4000;             // the whole course is a few hundred ids, so this is generous

const USER_RE = /^[a-z_][a-z0-9_-]{0,19}$/;   // the same rule the old username-only screen used
const KEY_RE = /^[0-9a-f]{64}$/;              // the 256-bit key the browser derives from the password
// Usernames the sign-in screen handles by itself; they must never become real accounts.
const RESERVED = new Set(['admin', 'deadhand', 'root', 'guest', 'system']);

const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra } });
// Errors are deliberately vague about which half was wrong, so the API cannot be used to find out
// which usernames exist. The client turns the code into a translated sentence.
const fail = (code, status = 400) => json({ error: code }, status);

function cors(origins, request) {
  const origin = request.headers.get('Origin') || '';
  const ok = origins.includes('*') || origins.includes(origin);
  return {
    'access-control-allow-origin': ok ? (origin || '*') : 'null',
    'access-control-allow-headers': 'content-type, authorization',
    'access-control-allow-methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'access-control-max-age': '86400',
    vary: 'Origin',
  };
}

async function readBody(request) {
  const len = +(request.headers.get('content-length') || 0);
  if (len > MAX_BODY) return null;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY) return null;
    const body = JSON.parse(text || '{}');
    return body && typeof body === 'object' && !Array.isArray(body) ? body : null;
  } catch { return null; }
}

// ---------------------------------------------------------------------------------------------------
// Rate limiting. One counter per key per window, kept in the database so it survives the Worker
// being recycled between requests.
// ---------------------------------------------------------------------------------------------------
async function tooMany(store, key, now, max) {
  const row = await store.getAttempts(key);
  if (!row || row.reset < now) return false;
  return row.n >= max;
}
async function countFail(store, key, now) {
  const row = await store.getAttempts(key);
  const fresh = !row || row.reset < now;
  await store.putAttempts({ k: key, n: fresh ? 1 : row.n + 1, reset: fresh ? now + WINDOW : row.reset });
}

// ---------------------------------------------------------------------------------------------------
// Progress. The client sends the ids it has finished; the server keeps the union of both sides.
// Union is the right rule here because finishing a lesson is permanent: if the phone knows about
// lesson 7 and the laptop knows about lesson 9, the person has done both, and no merge conflict
// can lose work. Whichever device wrote last decides only where the sidebar reopens.
// ---------------------------------------------------------------------------------------------------
const cleanIds = v => (Array.isArray(v) ? v : [])
  .filter(x => typeof x === 'string' && x.length > 0 && x.length <= 64 && /^[\w:-]+$/.test(x))
  .slice(0, MAX_IDS);
const cleanTag = v => (typeof v === 'string' && /^[\w-]{1,40}$/.test(v) ? v : null);
const union = (a, b) => [...new Set([...a, ...b])].sort();

const emptyProgress = name => ({ name, tutorial: '[]', practice: '[]', chapter: null, pchapter: null, labs: '{}', updated: 0 });

/* The other labs' progress, as a blob per lab. The cap is per lab and generous — a Latin Lab
   account that has finished all 686 sentences in both directions is about 85 KB — but it is
   there, because this column is opaque to the server and an opaque column with no limit is an
   invitation. */
const LAB_MAX = 128 * 1024;
const LAB_RE = /^[a-z][a-z0-9-]{0,15}$/;

/* Merge the incoming labs blob with the stored one, per lab, newest wins.
   The server does not look inside `data` and never merges two versions of it: it only refuses
   to let an older one replace a newer one. Reconciling two live versions needs to know what the
   fields mean, and only the lab that wrote them does. A client that gets a newer blob back than
   it sent is expected to merge locally and push the result. */
function mergeLabs(storedJson, incoming) {
  let stored = {};
  try { stored = JSON.parse(storedJson || '{}') || {}; } catch { stored = {}; }
  if (!incoming || typeof incoming !== 'object') return stored;
  for (const [lab, entry] of Object.entries(incoming)) {
    if (!LAB_RE.test(lab)) continue;                       // not a lab name we will store
    if (!entry || typeof entry !== 'object') continue;
    const at = Number(entry.updated);
    if (!Number.isFinite(at) || at <= 0) continue;         // undated: cannot be ordered, so ignored
    const was = stored[lab];
    if (was && Number(was.updated) > at) continue;         // stale: the stored one is newer
    const blob = { updated: at, data: entry.data === undefined ? null : entry.data };
    if (JSON.stringify(blob).length > LAB_MAX) continue;   // too big: keep what is there
    stored[lab] = blob;
  }
  return stored;
}
const shapeProgress = row => ({
  tutorial: JSON.parse(row.tutorial || '[]'),
  practice: JSON.parse(row.practice || '[]'),
  chapter: row.chapter, pchapter: row.pchapter, updated: row.updated,
  labs: (() => { try { return JSON.parse(row.labs || '{}') || {}; } catch { return {}; } })(),
});

async function mergeProgress(store, name, incoming, now) {
  const stored = (await store.getProgress(name)) || emptyProgress(name);
  const merged = {
    name,
    tutorial: JSON.stringify(union(JSON.parse(stored.tutorial || '[]'), cleanIds(incoming.tutorial))),
    practice: JSON.stringify(union(JSON.parse(stored.practice || '[]'), cleanIds(incoming.practice))),
    // A position only moves if this request actually carries one, so a device that has not opened
    // practice mode cannot wipe where the other device left off.
    chapter: cleanTag(incoming.chapter) ?? stored.chapter,
    pchapter: cleanTag(incoming.pchapter) ?? stored.pchapter,
    labs: JSON.stringify(mergeLabs(stored.labs, incoming.labs)),
    updated: now,
  };
  await store.putProgress(merged);
  return shapeProgress(merged);
}

// ---------------------------------------------------------------------------------------------------
// Sessions
// ---------------------------------------------------------------------------------------------------
async function newSession(store, name, now) {
  const token = randomHex(32);
  await store.addSession({ token_hash: await sha256hex(token), name, created: now, expires: now + SESSION_DAYS * DAY });
  return token;
}

// The token itself is never stored, only its hash, so a copy of the database does not let anybody
// resume a live session.
// The only location this service knows: the two-letter country Cloudflare attaches at the edge.
// Not derived from an IP address here and never stored alongside one — the IP never reaches the
// database or a log. Anything that is not two ASCII letters is discarded rather than guessed at,
// which is why local development stores nothing.
function countryOf(request) {
  const c = request.cf && request.cf.country;
  return typeof c === 'string' && /^[A-Z]{2}$/.test(c) ? c : null;
}

async function whoIs(store, request, now) {
  const auth = request.headers.get('Authorization') || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  if (!/^[0-9a-f]{64}$/.test(token)) return null;
  const row = await store.getSession(await sha256hex(token));
  if (!row || row.expires < now) return null;
  return { name: row.name, tokenHash: row.token_hash };
}

// ---------------------------------------------------------------------------------------------------
// The request handler
// ---------------------------------------------------------------------------------------------------
export async function handle(request, store, now = Date.now(), origins = ['*'], adminKey = '', labKey = '') {
  const headers = cors(origins, request);
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
  if (headers['access-control-allow-origin'] === 'null') return json({ error: 'origin' }, 403, headers);

  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, '') || '/';
  const send = (data, status = 200) => json(data, status, headers);
  const no = (code, status = 400) => json({ error: code }, status, headers);

  // Health check, so the browser can tell "the API is not deployed yet" from "I am offline"
  // without showing anybody an error they cannot act on.
  if (path === '/api/health' && request.method === 'GET') return send({ ok: true, service: 'linux-lab' });

  // Public status feed for status.html: the history the scheduled health check has recorded, and
  // the uptime percentage over that window. No session needed — there is nothing private in it.
  if (path === '/api/status' && request.method === 'GET') {
    const rows = await store.recentHealthLog(100);
    const up = rows.filter(r => r.ok).length;
    const uptimePct = rows.length ? Math.round((up / rows.length) * 1000) / 10 : null;
    return send({ service: 'linux-lab', uptimePct, checks: rows.map(r => ({ at: r.at, ok: !!r.ok, detail: r.detail || null })) });
  }

  // ---- admin: who is using this -----------------------------------------------------------------
  // The one route that returns other people's rows, so it is the one route with a real secret in
  // front of it. The secret is a Worker secret (wrangler secret put ADMIN_KEY), never a string in
  // the repository: the AMIN*3030 login that unlocks the course in a browser is public, so it can
  // unlock content on one machine and must never be able to read a user list.
  //
  // With no ADMIN_KEY configured the route does not exist at all, rather than returning 403. A 403
  // would confirm to anyone scanning that there is an admin surface here worth guessing at.
  if (path === '/api/admin/users' && request.method === 'GET') {
    if (!adminKey) return no('notFound', 404);
    // The throttle is checked before the key is looked at, the way signing in does it. Checking it
    // only after a failed compare would let somebody interleave guesses with a known-good key and
    // never meet the limit.
    if (await tooMany(store, 'admin', now, MAX_RECOVER_FAILS)) return no('tooMany', 429);
    const sent = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
    // Both sides are hashed first so the comparison runs over equal lengths whatever was sent,
    // and a wrong key costs the same time as a right one.
    if (!sameSecret(await sha256hex('admin:' + sent), await sha256hex('admin:' + adminKey))) {
      await countFail(store, 'admin', now);
      return no('notFound', 404);
    }
    await store.clearAttempts('admin');

    const rows = await store.listUsers(500);
    return send({
      count: rows.length,
      users: rows.map(r => {
        const p = shapeProgress(r.updated != null ? r : emptyProgress(r.name));
        const done = p.tutorial.length + p.practice.length;
        return {
          user: r.name,
          country: r.country || null,     // null means Cloudflare did not say, not "nowhere"
          created: r.created,
          seen: r.seen,
          updated: r.updated || null,
          lessons: p.tutorial.length,
          practice: p.practice.length,
          done,
          chapter: p.chapter,
          pchapter: p.pchapter,
        };
      }),
    });
  }

  // Real Linux machines: who asked for access, and who gets it. Same key and same throttle as the list above.
  if (path === '/api/admin/lab' && (request.method === 'GET' || request.method === 'PUT')) {
    const code = await adminOk({ request, adminKey, store, now, tooMany, countFail, max: MAX_RECOVER_FAILS });
    if (code !== 200) return no(code === 429 ? 'tooMany' : 'notFound', code);
    return labAdmin({ method: request.method, body: request.method === 'PUT' ? await readBody(request) : null, store, now, send, no });
  }

  // ---- mistakes that learners report: anybody may send one, only the owner reads them
  if (path === '/api/report' && request.method === 'POST') return sendReport({ body: await readBody(request), store, now, send, no, tooMany, countFail });
  if (path === '/api/admin/reports' && (request.method === 'GET' || request.method === 'DELETE')) {
    const code = await adminOk({ request, adminKey, store, now, tooMany, countFail, max: MAX_RECOVER_FAILS });
    if (code !== 200) return no(code === 429 ? 'tooMany' : 'notFound', code);
    return reportAdmin({ method: request.method, url, store, send, no });
  }

  // ---- register -------------------------------------------------------------------------------
  if (path === '/api/register' && request.method === 'POST') {
    const body = await readBody(request);
    if (!body) return no('bad');
    const name = String(body.user || '').trim().toLowerCase();
    const key = String(body.key || '');
    if (!USER_RE.test(name)) return no('userBad');
    if (RESERVED.has(name)) return no('userTaken', 409);
    if (!KEY_RE.test(key)) return no('bad');
    if (await store.getUser(name)) return no('userTaken', 409);

    const phrase = makePhrase();
    const pass = await makeVerifier(key);
    // The phrase is hashed the same way the password is, so the server cannot read it back out and
    // show it to anybody later. If the person loses it, it is genuinely gone.
    const rec = await makeVerifier(await sha256hex('recovery:' + name + ':' + phrase));
    try {
      await store.addUser({ name, pass_salt: pass.salt, pass_hash: pass.hash, rec_salt: rec.salt, rec_hash: rec.hash, created: now, country: countryOf(request) });
    } catch { return no('userTaken', 409); }  // two sign-ups racing for the same name
    await store.putProgress(emptyProgress(name));
    const token = await newSession(store, name, now);
    return send({ user: name, token, phrase, progress: shapeProgress(emptyProgress(name)) }, 201);
  }

  // ---- sign in --------------------------------------------------------------------------------
  if (path === '/api/login' && request.method === 'POST') {
    const body = await readBody(request);
    if (!body) return no('bad');
    const name = String(body.user || '').trim().toLowerCase();
    const key = String(body.key || '');
    if (!USER_RE.test(name) || !KEY_RE.test(key)) return no('signinBad', 401);
    if (await tooMany(store, 'login:' + name, now, MAX_FAILS)) return no('tooMany', 429);

    const user = await store.getUser(name);
    // An unknown username still costs a hash, so the reply takes the same time either way.
    const ok = user
      ? await checkVerifier(key, user.pass_salt, user.pass_hash)
      : await checkVerifier(key, 'decoy', 'decoy');
    if (!user || !ok) { await countFail(store, 'login:' + name, now); return no('signinBad', 401); }

    await store.clearAttempts('login:' + name);
    await store.touchUser(name, now, countryOf(request));
    const token = await newSession(store, name, now);
    const stored = (await store.getProgress(name)) || emptyProgress(name);
    return send({ user: name, token, progress: shapeProgress(stored) });
  }

  // ---- recover a password with the phrase ------------------------------------------------------
  if (path === '/api/recover' && request.method === 'POST') {
    const body = await readBody(request);
    if (!body) return no('bad');
    const name = String(body.user || '').trim().toLowerCase();
    const phrase = tidyPhrase(body.phrase);
    const key = String(body.key || '');
    if (!USER_RE.test(name) || !KEY_RE.test(key) || !phrase) return no('recoverBad', 401);
    if (await tooMany(store, 'recover:' + name, now, MAX_RECOVER_FAILS)) return no('tooMany', 429);

    const user = await store.getUser(name);
    const given = await sha256hex('recovery:' + name + ':' + phrase);
    const ok = user
      ? await checkVerifier(given, user.rec_salt, user.rec_hash)
      : await checkVerifier(given, 'decoy', 'decoy');
    if (!user || !ok) { await countFail(store, 'recover:' + name, now); return no('recoverBad', 401); }

    const pass = await makeVerifier(key);
    await store.setPassword(name, pass.salt, pass.hash);
    // Everything signed in with the old password is logged out, which is the point of a reset.
    await store.deleteUserSessions(name);
    await store.clearAttempts('recover:' + name);
    await store.clearAttempts('login:' + name);
    const token = await newSession(store, name, now);
    const stored = (await store.getProgress(name)) || emptyProgress(name);
    return send({ user: name, token, progress: shapeProgress(stored) });
  }

  // ---- everything below needs a session --------------------------------------------------------
  const who = await whoIs(store, request, now);

  if (path === '/api/logout' && request.method === 'POST') {
    if (who) await store.deleteSession(who.tokenHash);
    return send({ ok: true });   // logging out is never an error, even with a dead token
  }

  if (!who) return no('session', 401);

  const lab = await labRoutes({ path, method: request.method, who, store, now, labKey, send, no });
  if (lab) return lab;

  if (path === '/api/progress' && request.method === 'GET') {
    const stored = (await store.getProgress(who.name)) || emptyProgress(who.name);
    return send({ user: who.name, progress: shapeProgress(stored) });
  }

  if (path === '/api/progress' && request.method === 'PUT') {
    const body = await readBody(request);
    if (!body) return no('bad');
    const progress = await mergeProgress(store, who.name, body, now);
    await store.touchUser(who.name, now);
    return send({ user: who.name, progress });
  }

  // Leaving should be as easy as arriving: this erases the account, its progress and its sessions.
  if (path === '/api/account' && request.method === 'DELETE') {
    await store.deleteUser(who.name);
    return send({ ok: true });
  }

  return no('notFound', 404);
}

export default {
  async fetch(request, env) {
    const origins = (env.ALLOWED_ORIGINS || '*').split(',').map(s => s.trim()).filter(Boolean);
    try {
      return await handle(request, d1Store(env.DB), Date.now(), origins, env.ADMIN_KEY || '', env.LAB_SIGNING_KEY || '');
    } catch (err) {
      // Never leak a stack trace to the browser; the detail goes to the Worker log instead.
      console.error('linux-lab api', err?.stack || err);
      return json({ error: 'server' }, 500, cors(origins, request));
    }
  },
  // Two cron triggers share this entry point (see wrangler.toml), told apart by their schedule.
  async scheduled(event, env) {
    const store = d1Store(env.DB);
    const now = Date.now();

    // Nightly: clears expired sessions and stale rate-limit rows.
    if (event.cron === '17 4 * * *') { await store.sweep(now); return; }

    // Every 15 minutes: confirm the database answers, log the result, and prune old history.
    // This is the whole health check — there is no second machine to ping it from, so "the
    // database Linux Lab depends on is reachable" is the most meaningful uptime signal available
    // without standing up infrastructure just to watch other infrastructure.
    let ok = true, detail = null;
    try {
      await env.DB.prepare('SELECT 1').first();
    } catch (err) {
      ok = false;
      detail = String(err?.message || err).slice(0, 200);
    }
    await store.addHealthLog({ at: now, ok, detail });
    await store.pruneHealthLog(now - 30 * DAY);

    if (!ok && env.ALERT_WEBHOOK_URL) {
      try {
        await fetch(env.ALERT_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ content: `⚠️ Linux Lab API health check failed: ${detail}` }),
        });
      } catch { /* best effort — an unreachable webhook must not break the cron */ }
    }
  },
};

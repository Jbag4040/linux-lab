/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Access to real Linux machines. An account alone is not enough: the owner approves each person first, which takes the
// place of email verification without anybody having to hand over an email address.
//
// An approved, signed-in person can swap their session for a token that lives five minutes. The lab host checks its
// signature with the public key and never sees a password, a session or this database.
import { sha256hex, sameSecret } from './crypto.js';

export const TOKEN_LIFE_S = 300;
const STATUSES = ['approved', 'suspended', 'requested'], ROLES = ['student', 'admin'];
const b64u = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const part = o => b64u(new TextEncoder().encode(JSON.stringify(o)));

export async function signLabToken({ user, role }, pem, now) {
  const der = Uint8Array.from(atob(pem.replace(/-----[^-]+-----/g, '').replace(/\s|\\n/g, '')), c => c.charCodeAt(0));
  const key = await crypto.subtle.importKey('pkcs8', der, { name: 'Ed25519' }, false, ['sign']);
  const iat = Math.floor(now / 1000), text = `${part({ alg: 'EdDSA', typ: 'JWT' })}.${part({ iss: 'linux-lab-api', aud: 'linux-lab-host', sub: user, role, iat, exp: iat + TOKEN_LIFE_S })}`;
  return `${text}.${b64u(await crypto.subtle.sign('Ed25519', key, new TextEncoder().encode(text)))}`;
}

// Handles /api/lab/* for a signed-in person. Returns null for paths that are not its own.
export async function labRoutes({ path, method, who, store, now, labKey, send, no }) {
  if (!path.startsWith('/api/lab/')) return null;
  if (!labKey) return no('labOff', 404); // not set up: the site then hides the feature
  const row = await store.getLabAccess(who.name);
  if (path === '/api/lab/access' && method === 'GET') return send({ status: row?.status ?? 'none' });
  if (path === '/api/lab/request' && method === 'POST') {
    if (!row) await store.putLabAccess({ name: who.name, status: 'requested', role: 'student', updated: now }); // never changes an existing decision
    return send({ status: row?.status ?? 'requested' });
  }
  if (path === '/api/lab/token' && method === 'POST') {
    if (row?.status !== 'approved') return no(row?.status === 'suspended' ? 'labSuspended' : 'labWait', 403);
    return send({ token: await signLabToken({ user: who.name, role: row.role }, labKey, now), expires: now + TOKEN_LIFE_S * 1000 });
  }
  return no('notFound', 404);
}

// GET and PUT /api/admin/lab: the list of requests, and the decision about one person. The caller has checked the admin key.
export async function labAdmin({ method, body, store, now, send, no }) {
  if (method === 'GET') return send({ people: await store.listLabAccess(500) });
  const name = String(body?.user ?? '').trim().toLowerCase(), status = body?.status, role = body?.role ?? 'student';
  if (!STATUSES.includes(status) || !ROLES.includes(role)) return no('bad');
  if (!(await store.getUser(name))) return no('noUser', 404);
  await store.putLabAccess({ name, status, role, updated: now });
  return send({ user: name, status, role });
}

// The admin key check, shared by every admin route: throttled first, then compared over equal lengths.
export async function adminOk({ request, adminKey, store, now, tooMany, countFail, max }) {
  if (!adminKey) return 404;
  if (await tooMany(store, 'admin', now, max)) return 429;
  const sent = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!sameSecret(await sha256hex('admin:' + sent), await sha256hex('admin:' + adminKey))) { await countFail(store, 'admin', now); return 404; }
  await store.clearAttempts('admin'); return 200;
}

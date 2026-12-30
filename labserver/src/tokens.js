/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Checks the short-lived access tokens (JWT, EdDSA) that the account server signs, and hands out terminal tickets.
// This machine holds only the public key: even if it were taken over, it could not create access for anybody.
import { verify, randomBytes, createHash } from 'node:crypto';

export const AUDIENCE = 'linux-lab-host', ISSUER = 'linux-lab-api', MAX_LIFE_S = 600;
export class HttpError extends Error { constructor(status, code) { super(code); this.status = status; this.code = code; } }

export function checkToken(token, publicKey, now = Date.now()) {
  const no = () => new HttpError(401, 'token'), p = String(token ?? '').split('.');
  if (p.length !== 3 || p.some(x => !/^[A-Za-z0-9_-]+$/.test(x)) || token.length > 2048) throw no();
  let head, c; try { head = JSON.parse(Buffer.from(p[0], 'base64url')); c = JSON.parse(Buffer.from(p[1], 'base64url')); } catch { throw no(); }
  if (head?.alg !== 'EdDSA' || !c || !verify(null, Buffer.from(`${p[0]}.${p[1]}`), publicKey, Buffer.from(p[2], 'base64url'))) throw no();
  const s = Math.floor(now / 1000);
  if (c.aud !== AUDIENCE || c.iss !== ISSUER || !Number.isInteger(c.exp) || !Number.isInteger(c.iat) || c.exp <= s || c.iat > s + 30 || c.exp - c.iat > MAX_LIFE_S) throw no();
  if (!/^[a-z_][a-z0-9_-]{0,19}$/.test(c.sub ?? '')) throw no();
  return { user: c.sub, admin: c.role === 'admin' };
}

// A ticket opens one terminal connection, once, within seconds. Only its hash is kept.
export function createTickets(lifeMs) {
  const open = new Map(), h = t => createHash('sha256').update(t).digest('hex');
  return {
    issue(user, lab, now = Date.now()) { for (const [k, v] of open) if (v.exp <= now) open.delete(k); const t = randomBytes(32).toString('base64url'); open.set(h(t), { user, lab, exp: now + lifeMs }); return t; },
    redeem(t, now = Date.now()) { if (typeof t !== 'string' || t.length > 100) return null; const k = h(t), v = open.get(k); open.delete(k); return v && v.exp > now ? v : null; },
    get size() { return open.size; },
  };
}

export function createLimiter(max, windowMs) {
  const m = new Map();
  return (key, now = Date.now()) => { if (m.size > 5000) for (const [k, v] of m) if (v.reset <= now) m.delete(k); const v = m.get(key); if (!v || v.reset <= now) { m.set(key, { n: 1, reset: now + windowMs }); return true; } return ++v.n <= max; };
}

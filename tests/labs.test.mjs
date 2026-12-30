/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Access to real Linux machines, on the account server: asking, approving, suspending, and the signed token.
import { generateKeyPairSync } from 'node:crypto';
import { handle } from '../worker/src/worker.js';
import { memStore } from '../worker/src/store.js';
import { checkToken } from '../labserver/src/tokens.js';
import { LABT } from '../js/i18n-labs.js';
import { LANGS } from '../js/i18n.js';

let bad = 0, n = 0; const eq = (a, b, t) => { n++; if (JSON.stringify(a) !== JSON.stringify(b)) { bad++; console.log(`FAIL ${t}: got ${JSON.stringify(a)}, wanted ${JSON.stringify(b)}`); } };
const O = 'https://example.test', KEY = 'a'.repeat(64), ADMIN = 'the-admin-key', pair = generateKeyPairSync('ed25519'), PEM = pair.privateKey.export({ type: 'pkcs8', format: 'pem' });
let now = 1_800_000_000_000; const store = memStore();
const call = async (path, { method = 'POST', body, token, lab = PEM, admin = ADMIN } = {}) => { const r = await handle(new Request('https://api.test' + path, { method, headers: { origin: O, ...(body ? { 'content-type': 'application/json' } : {}), ...(token ? { authorization: 'Bearer ' + token } : {}) }, body: body && JSON.stringify(body) }), store, now, [O], admin, lab); return { s: r.status, d: await r.json() }; };
const ada = (await call('/api/register', { body: { user: 'ada', key: KEY } })).d.token, bob = (await call('/api/register', { body: { user: 'bob', key: KEY } })).d.token;

eq((await call('/api/lab/token')).s, 401, 'no session, no token');
eq((await call('/api/lab/access', { method: 'GET', token: ada, lab: '' })).d, { error: 'labOff' }, 'without a signing key the feature is off');
eq((await call('/api/lab/access', { method: 'GET', token: ada })).d, { status: 'none' }, 'a new account has not asked');
eq((await call('/api/lab/token', { token: ada })).d, { error: 'labWait' }, 'a new account gets no token');
eq((await call('/api/lab/request', { token: ada })).d, { status: 'requested' }, 'asking is recorded');
eq((await call('/api/lab/token', { token: ada })).s, 403, 'asking is not approval');
eq((await call('/api/admin/lab', { method: 'PUT', token: ada, body: { user: 'ada', status: 'approved' } })).s, 404, 'a user cannot approve themselves');
eq((await call('/api/admin/lab', { method: 'GET', token: ADMIN, admin: '' })).s, 404, 'without an admin key there is no admin route');
eq((await call('/api/admin/lab', { method: 'GET', token: ADMIN })).d.people.map(p => [p.name, p.status]), [['ada', 'requested']], 'the owner sees the request');
eq((await call('/api/admin/lab', { method: 'PUT', token: ADMIN, body: { user: 'nobody', status: 'approved' } })).d, { error: 'noUser' }, 'only real accounts can be approved');
eq((await call('/api/admin/lab', { method: 'PUT', token: ADMIN, body: { user: 'ada', status: 'root' } })).s, 400, 'only known decisions');
eq((await call('/api/admin/lab', { method: 'PUT', token: ADMIN, body: { user: 'ada', status: 'approved' } })).d, { user: 'ada', status: 'approved', role: 'student' }, 'approval');
const t = (await call('/api/lab/token', { token: ada })).d.token;
eq(checkToken(t, pair.publicKey, now), { user: 'ada', admin: false }, 'the lab host accepts the token');
const dies = (f, m) => { let e = null; try { f(); } catch (x) { e = x.code; } eq(e, 'token', m); };
dies(() => checkToken(t, pair.publicKey, now + 301000), 'the token expires after five minutes');
dies(() => checkToken(t, generateKeyPairSync('ed25519').publicKey, now), 'a token signed with another key is refused');
{ const [h, , s] = t.split('.'), c = Buffer.from(JSON.stringify({ iss: 'linux-lab-api', aud: 'linux-lab-host', sub: 'bob', role: 'admin', iat: now / 1000, exp: now / 1000 + 300 })).toString('base64url'); dies(() => checkToken(`${h}.${c}.${s}`, pair.publicKey, now), 'changed contents are refused'); dies(() => checkToken(`${Buffer.from('{"alg":"none"}').toString('base64url')}.${c}.${s}`, pair.publicKey, now), 'alg none is refused'); }
eq((await call('/api/lab/token', { token: bob })).s, 403, 'approval counts for one person only');
await call('/api/admin/lab', { method: 'PUT', token: ADMIN, body: { user: 'ada', status: 'suspended' } });
eq((await call('/api/lab/token', { token: ada })).d, { error: 'labSuspended' }, 'a suspended person gets no token');
eq((await call('/api/lab/request', { token: ada })).d, { status: 'suspended' }, 'asking again does not undo a suspension');
eq((await call('/api/progress', { method: 'GET', token: ada })).s, 200, 'lessons still work while suspended');
await call('/api/account', { method: 'DELETE', token: ada }); eq(await store.getLabAccess('ada'), null, 'deleting the account removes its access');
for (let i = 0; i < 5; i++) await call('/api/admin/lab', { method: 'GET', token: 'guess' + i });
eq((await call('/api/admin/lab', { method: 'GET', token: ADMIN })).s, 429, 'guessing the admin key is throttled');

for (const [l] of LANGS) for (const [k, v] of Object.entries(LABT.en)) { n++; if (!LABT[l]?.[k] || typeof LABT[l][k] !== typeof v) { bad++; console.log('FAIL', l, 'has no text for', k); } }
console.log(`labs: ${n} checks on access, tokens and ${LANGS.length} languages, ${bad} problems`);
process.exit(bad ? 1 : 0);

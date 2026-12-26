/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Tests for the account API in worker/ and the translated strings the sign-in screens use.
// The Worker handler is driven directly with an in-memory store and a fixed clock, so these run
// in plain Node with no wrangler, no network and no database.

import { handle } from '../worker/src/worker.js';
import { memStore } from '../worker/src/store.js';
import { WORDS, makePhrase, tidyPhrase, makeVerifier, checkVerifier, sameSecret } from '../worker/src/crypto.js';
import { AUTH_LANGS, ta, taErr } from '../js/i18n-auth.js';
import { LANGS } from '../js/i18n.js';
import { WORDS as BROWSER_WORDS } from '../js/words.js';

let problems = 0, checks = 0;
const fail = msg => { console.log('FAIL ' + msg); problems++; };
const ok = (cond, msg) => { checks++; if (!cond) fail(msg); };
const eq = (got, want, msg) => ok(got === want, `${msg} (got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)})`);

const KEY = 'a'.repeat(64);          // what the browser sends instead of a password
const KEY2 = 'b'.repeat(64);
const ORIGIN = 'https://example.test';
const req = (path, { method = 'POST', body, token, origin = ORIGIN } = {}) =>
  new Request('https://api.test' + path, {
    method,
    headers: { origin, ...(body ? { 'content-type': 'application/json' } : {}), ...(token ? { authorization: 'Bearer ' + token } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

let clock = 1_700_000_000_000;
const call = async (store, path, opts) => {
  const res = await handle(req(path, opts), store, clock, [ORIGIN]);
  let data = null; try { data = await res.json(); } catch { /* 204 */ }
  return { status: res.status, data, headers: res.headers };
};
const fresh = () => memStore();
// Registers a user and hands back the session token.
const signUp = async (store, name = 'ada', key = KEY) => (await call(store, '/api/register', { body: { user: name, key } })).data;

// ---------------------------------------------------------------------------------------------------
// crypto helpers
// ---------------------------------------------------------------------------------------------------
{
  eq(WORDS.length, 256, 'the word list is exactly 256 long, so every draw of a byte is a valid word');
  eq(new Set(WORDS).size, 256, 'the words are all different');
  ok(WORDS.every(w => /^[a-z]{2,12}$/.test(w)), 'the words are plain lowercase letters');
  eq(new Set(WORDS.map(w => w.slice(0, 3))).size, 256, 'no two words share their first three letters');

  eq(BROWSER_WORDS.length, WORDS.length, 'the browser and the Worker draw phrases from lists of the same length');
  ok(BROWSER_WORDS.every((w, i) => w === WORDS[i]), 'the two word lists are identical, so a phrase reads the same wherever it was made');

  const phrase = makePhrase();
  eq(phrase.split(' ').length, 6, 'a phrase is six words');
  ok(phrase.split(' ').every(w => WORDS.includes(w)), 'every word of a phrase comes from the list');
  ok(new Set([...Array(40)].map(() => makePhrase())).size === 40, 'phrases do not repeat');
  eq(tidyPhrase('  Apple\n BLUE\tcedar  '), 'apple blue cedar', 'a retyped phrase is tidied before it is checked');

  const v = await makeVerifier(KEY);
  ok(await checkVerifier(KEY, v.salt, v.hash), 'the right key verifies');
  ok(!(await checkVerifier(KEY2, v.salt, v.hash)), 'the wrong key does not');
  const w = await makeVerifier(KEY);
  ok(v.salt !== w.salt && v.hash !== w.hash, 'two accounts with the same password store different rows');
  ok(!sameSecret('abc', 'abcd') && !sameSecret('abc', 'abd') && sameSecret('abc', 'abc'), 'the constant-time compare is still a correct compare');
}

// ---------------------------------------------------------------------------------------------------
// register
// ---------------------------------------------------------------------------------------------------
{
  const s = fresh();
  const r = await call(s, '/api/register', { body: { user: 'Ada', key: KEY } });
  eq(r.status, 201, 'registering returns 201');
  eq(r.data.user, 'ada', 'the username is lowercased');
  eq(r.data.phrase.split(' ').length, 6, 'registering hands back a six-word phrase');
  ok(/^[0-9a-f]{64}$/.test(r.data.token), 'registering hands back a session token');
  ok(!(await s.getUser('ada')).pass_hash.includes(KEY), 'the key the browser sent is not stored as-is');
  eq((await s.getUser('ada')).rec_hash.length, 64, 'the recovery phrase is stored only as a hash');
  ok(!JSON.stringify([...s._users.values()]).includes(r.data.phrase), 'the phrase itself is nowhere in the database');

  eq((await call(s, '/api/register', { body: { user: 'ada', key: KEY2 } })).status, 409, 'the same name cannot be registered twice');
  eq((await call(s, '/api/register', { body: { user: 'admin', key: KEY } })).status, 409, 'the maintenance logins cannot be registered');
  eq((await call(s, '/api/register', { body: { user: 'deadhand', key: KEY } })).status, 409, 'nor the veteran login');
  eq((await call(s, '/api/register', { body: { user: '9lives', key: KEY } })).data.error, 'userBad', 'a username must start with a letter or _');
  eq((await call(s, '/api/register', { body: { user: 'a'.repeat(21), key: KEY } })).data.error, 'userBad', 'a username is at most 20 characters');
  eq((await call(s, '/api/register', { body: { user: 'bob', key: 'short' } })).data.error, 'bad', 'the key has to be a 256-bit hex string');
  eq((await call(s, '/api/register', { body: { user: 'bob' } })).data.error, 'bad', 'a missing key is refused');
}

// ---------------------------------------------------------------------------------------------------
// sign in
// ---------------------------------------------------------------------------------------------------
{
  const s = fresh();
  await signUp(s);
  const good = await call(s, '/api/login', { body: { user: 'ada', key: KEY } });
  eq(good.status, 200, 'the right password signs in');
  ok(/^[0-9a-f]{64}$/.test(good.data.token), 'signing in hands back a token');

  const bad = await call(s, '/api/login', { body: { user: 'ada', key: KEY2 } });
  eq(bad.status, 401, 'the wrong password is refused');
  const missing = await call(s, '/api/login', { body: { user: 'nobody', key: KEY } });
  eq(missing.status, 401, 'an unknown username is refused');
  eq(missing.data.error, bad.data.error, 'an unknown username and a wrong password give the same answer, so the API cannot be used to find out who has an account');

  // Sessions are stored hashed, so a stolen database does not hand over live sessions.
  const stored = [...s._sessions.keys()];
  ok(!stored.includes(good.data.token), 'the session token itself is never stored');
}

// ---------------------------------------------------------------------------------------------------
// rate limiting
// ---------------------------------------------------------------------------------------------------
{
  const s = fresh();
  await signUp(s);
  for (let i = 0; i < 10; i++) await call(s, '/api/login', { body: { user: 'ada', key: KEY2 } });
  const blocked = await call(s, '/api/login', { body: { user: 'ada', key: KEY2 } });
  eq(blocked.status, 429, 'guessing is cut off after ten tries');
  eq((await call(s, '/api/login', { body: { user: 'ada', key: KEY } })).status, 429, 'and the real password is refused too while the block lasts');

  clock += 16 * 60 * 1000;
  eq((await call(s, '/api/login', { body: { user: 'ada', key: KEY } })).status, 200, 'the block lifts after the window passes');
  clock -= 16 * 60 * 1000;

  const s2 = fresh();
  await signUp(s2);
  for (let i = 0; i < 9; i++) await call(s2, '/api/login', { body: { user: 'ada', key: KEY2 } });
  eq((await call(s2, '/api/login', { body: { user: 'ada', key: KEY } })).status, 200, 'a correct password still works below the limit');
  eq((await call(s2, '/api/login', { body: { user: 'ada', key: KEY2 } })).status, 401, 'and signing in successfully clears the count');
}

// ---------------------------------------------------------------------------------------------------
// progress: the union rule that makes desktop-to-phone work
// ---------------------------------------------------------------------------------------------------
{
  const s = fresh();
  const { token } = await signUp(s);

  const empty = await call(s, '/api/progress', { method: 'GET', token });
  eq(JSON.stringify(empty.data.progress.tutorial), '[]', 'a new account starts with no progress');

  await call(s, '/api/progress', { method: 'PUT', token, body: { tutorial: ['pwd', 'ls'], chapter: 'basics' } });
  const laptop = await call(s, '/api/progress', { method: 'PUT', token, body: { tutorial: ['ls', 'cd'], chapter: 'files' } });
  eq(JSON.stringify(laptop.data.progress.tutorial), JSON.stringify(['cd', 'ls', 'pwd']), 'progress from two devices is merged, not overwritten');
  eq(laptop.data.progress.chapter, 'files', 'the most recent device decides where the sidebar reopens');

  const phone = await call(s, '/api/progress', { method: 'PUT', token, body: { practice: ['s1'] } });
  eq(JSON.stringify(phone.data.progress.tutorial), JSON.stringify(['cd', 'ls', 'pwd']), 'a device that only did practice does not wipe tutorial progress');
  eq(phone.data.progress.chapter, 'files', 'nor does it move a position it knows nothing about');
  eq(JSON.stringify(phone.data.progress.practice), JSON.stringify(['s1']), 'practice progress is kept apart from the tutorial');

  const dirty = await call(s, '/api/progress', { method: 'PUT', token, body: { tutorial: ['ok-id', 'a space', '../etc/passwd', 42, null, 'x'.repeat(100)], chapter: 'no spaces here' } });
  eq(JSON.stringify(dirty.data.progress.tutorial), JSON.stringify(['cd', 'ls', 'ok-id', 'pwd']), 'ids that do not look like lesson ids are dropped');
  eq(dirty.data.progress.chapter, 'files', 'and so is a chapter name that does not look like one');

  const many = await call(s, '/api/progress', { method: 'PUT', token, body: { practice: [...Array(5000)].map((_, i) => 'id' + i) } });
  ok(many.data.progress.practice.length <= 4001, 'an absurdly long list is capped');
}

// ---------------------------------------------------------------------------------------------------
// sessions
// ---------------------------------------------------------------------------------------------------
{
  const s = fresh();
  const { token } = await signUp(s);
  eq((await call(s, '/api/progress', { method: 'GET' })).status, 401, 'no token, no progress');
  eq((await call(s, '/api/progress', { method: 'GET', token: 'f'.repeat(64) })).status, 401, 'an invented token is refused');
  eq((await call(s, '/api/progress', { method: 'GET', token: 'not-hex' })).status, 401, 'a malformed token is refused');

  eq((await call(s, '/api/logout', { token })).status, 200, 'logging out works');
  eq((await call(s, '/api/progress', { method: 'GET', token })).status, 401, 'and the token stops working afterwards');
  eq((await call(s, '/api/logout', { token })).status, 200, 'logging out twice is not an error');

  const live = await signUp(s, 'bo');
  clock += 91 * 86400000;
  eq((await call(s, '/api/progress', { method: 'GET', token: live.token })).status, 401, 'a session expires after 90 days');
  clock -= 91 * 86400000;
}

// ---------------------------------------------------------------------------------------------------
// recovery
// ---------------------------------------------------------------------------------------------------
{
  const s = fresh();
  const { phrase, token } = await signUp(s);
  await call(s, '/api/progress', { method: 'PUT', token, body: { tutorial: ['pwd'] } });

  eq((await call(s, '/api/recover', { body: { user: 'ada', phrase: 'wrong words entirely here now', key: KEY2 } })).status, 401, 'a wrong phrase is refused');
  const r = await call(s, '/api/recover', { body: { user: 'ada', phrase: phrase.toUpperCase().replace(/ /g, '  '), key: KEY2 } });
  eq(r.status, 200, 'the right phrase resets the password, even retyped with odd spacing and capitals');
  eq(JSON.stringify(r.data.progress.tutorial), JSON.stringify(['pwd']), 'and the progress survives the reset');

  eq((await call(s, '/api/login', { body: { user: 'ada', key: KEY2 } })).status, 200, 'the new password works');
  eq((await call(s, '/api/login', { body: { user: 'ada', key: KEY } })).status, 401, 'the old one does not');
  eq((await call(s, '/api/progress', { method: 'GET', token })).status, 401, 'resetting signs the old sessions out');

  const s2 = fresh();
  await signUp(s2, 'eve');
  for (let i = 0; i < 5; i++) await call(s2, '/api/recover', { body: { user: 'eve', phrase: 'no no no no no no', key: KEY2 } });
  eq((await call(s2, '/api/recover', { body: { user: 'eve', phrase: 'no no no no no no', key: KEY2 } })).status, 429, 'phrase guessing is cut off after five tries, which is what keeps a six-word phrase strong enough');
}

// ---------------------------------------------------------------------------------------------------
// deleting an account, CORS, and the odds and ends
// ---------------------------------------------------------------------------------------------------
{
  const s = fresh();
  const { token } = await signUp(s);
  await call(s, '/api/progress', { method: 'PUT', token, body: { tutorial: ['pwd'] } });
  eq((await call(s, '/api/account', { method: 'DELETE', token })).status, 200, 'an account can be deleted');
  eq(await s.getUser('ada'), null, 'the user row is gone');
  eq(await s.getProgress('ada'), null, 'the progress is gone with it');
  eq((await call(s, '/api/login', { body: { user: 'ada', key: KEY } })).status, 401, 'and the account cannot be signed into afterwards');

  eq((await call(s, '/api/health', { method: 'GET' })).status, 200, 'the health check answers');
  eq((await call(s, '/api/nope', { method: 'GET', token })).status, 401, 'an unknown path still needs a session');
  const other = await handle(req('/api/login', { origin: 'https://evil.test', body: { user: 'ada', key: KEY } }), s, clock, [ORIGIN]);
  eq(other.status, 403, 'a page on another origin is turned away');
  const pre = await handle(req('/api/login', { method: 'OPTIONS', origin: ORIGIN }), s, clock, [ORIGIN]);
  eq(pre.status, 204, 'the preflight is answered');
  eq(pre.headers.get('access-control-allow-origin'), ORIGIN, 'and names the allowed origin');

  const s3 = fresh();
  const old = await signUp(s3, 'zed');
  clock += 91 * 86400000;
  await s3.sweep(clock);
  eq(s3._sessions.size, 0, 'the nightly sweep clears expired sessions');
  ok(await s3.getUser('zed'), 'but leaves the account itself alone');
  eq(old.user, 'zed', 'sanity: the account that was swept belonged to the right person');
  clock -= 91 * 86400000;
}

// ---------------------------------------------------------------------------------------------------
// the seven languages of the sign-in screens
// ---------------------------------------------------------------------------------------------------
{
  const courseLangs = LANGS.map(l => l[0]);
  eq(AUTH_LANGS.length, courseLangs.length, 'the sign-in screens cover every course language');
  for (const code of courseLangs) ok(AUTH_LANGS.includes(code), `the sign-in screens have ${code}`);

  const keys = Object.keys(ta('en'));
  for (const code of AUTH_LANGS) {
    const t = ta(code);
    for (const k of keys) {
      if (!(k in t)) { fail(`${code} is missing the string ${k}`); continue; }
      if (typeof t[k] !== 'string' || !t[k].trim()) fail(`${code}.${k} is empty`);
    }
    for (const k of Object.keys(t)) if (!keys.includes(k)) fail(`${code} has a string English does not: ${k}`);
    // English leaking into a translation is the bug this catches; the phrase words stay English on
    // purpose, but they live in the Worker, not in these strings.
    if (code !== 'en') {
      const same = keys.filter(k => t[k] === ta('en')[k] && t[k].length > 12);
      if (same.length) fail(`${code} left these untranslated: ${same.join(', ')}`);
    }
  }
  for (const code of AUTH_LANGS) {
    eq(taErr(code, 'userTaken'), ta(code).errUserTaken, `${code} maps an API error code to its own sentence`);
    eq(taErr(code, 'nonsense'), ta(code).errServer, `${code} falls back to a sensible sentence for an unknown error code`);
  }
}

// ---------------------------------------------------------------------------------------------------
// the admin console's one endpoint
// ---------------------------------------------------------------------------------------------------
{
  const ADMIN = 'a-long-random-admin-key';
  // handle() takes the key as its fifth argument, the way the Worker entry point passes env.ADMIN_KEY.
  const adminCall = async (store, { key, country } = {}) => {
    const headers = { origin: ORIGIN, ...(key ? { authorization: 'Bearer ' + key } : {}) };
    const r = new Request('https://api.test/api/admin/users', { method: 'GET', headers });
    if (country) Object.defineProperty(r, 'cf', { value: { country }, configurable: true });
    const res = await handle(r, store, clock, [ORIGIN], ADMIN);
    let data = null; try { data = await res.json(); } catch { /* 204 */ }
    return { status: res.status, data };
  };
  // Registering or signing in while Cloudflare reports a country, the way the edge does.
  const fromCountry = async (store, path, body, country) => {
    const r = req(path, { body });
    Object.defineProperty(r, 'cf', { value: { country }, configurable: true });
    const res = await handle(r, store, clock, [ORIGIN], ADMIN);
    return { status: res.status, data: await res.json().catch(() => null) };
  };

  {
    const s = fresh();
    await signUp(s, 'ada');
    // With no key configured the route must not exist, not merely refuse.
    const off = await handle(new Request('https://api.test/api/admin/users', { method: 'GET', headers: { origin: ORIGIN } }), s, clock, [ORIGIN], '');
    eq(off.status, 404, 'with no ADMIN_KEY set the admin route does not exist');

    eq((await adminCall(s)).status, 404, 'no key sent is a 404, which does not advertise the route');
    eq((await adminCall(s, { key: 'wrong' })).status, 404, 'a wrong key is a 404 too');
    eq((await adminCall(s, { key: ADMIN + 'x' })).status, 404, 'a key with the right prefix still fails');

    const good = await adminCall(s, { key: ADMIN });
    eq(good.status, 200, 'the right key is let through');
    eq(good.data.count, 1, 'one account, one row');
    eq(good.data.users[0].user, 'ada', 'the row names the account');
    eq(good.data.users[0].done, 0, 'a new account has finished nothing');
    eq(good.data.users[0].country, null, 'a sign-up with no edge country stores none rather than guessing');
    ok(!('pass_hash' in good.data.users[0]) && !('rec_hash' in good.data.users[0]),
      'the admin list never carries a password or recovery hash');
    ok(!JSON.stringify(good.data).includes('pass_salt'), 'nor a salt');
  }

  {
    // Country is recorded at sign-up and refreshed at sign-in, and never blanked by a request
    // that arrives without one (a local dev server, say).
    const s = fresh();
    await fromCountry(s, '/api/register', { user: 'ada', key: KEY }, 'IE');
    let row = (await adminCall(s, { key: ADMIN })).data.users[0];
    eq(row.country, 'IE', 'the country Cloudflare reported at sign-up is kept');

    await fromCountry(s, '/api/login', { user: 'ada', key: KEY }, 'PT');
    row = (await adminCall(s, { key: ADMIN })).data.users[0];
    eq(row.country, 'PT', 'signing in from elsewhere updates it');

    await call(s, '/api/login', { body: { user: 'ada', key: KEY } });   // no cf at all
    row = (await adminCall(s, { key: ADMIN })).data.users[0];
    eq(row.country, 'PT', 'a request with no country leaves the last known one alone');

    for (const bad of ['', 'XYZ', 'ie', 'T1', 12, null]) {
      const s2 = fresh();
      await fromCountry(s2, '/api/register', { user: 'bob', key: KEY }, bad);
      eq((await adminCall(s2, { key: ADMIN })).data.users[0].country, null,
        `a country of ${JSON.stringify(bad)} is discarded, not stored`);
    }
  }

  {
    // Progress is reported, and the newest-seen account comes first.
    const s = fresh();
    const ada = await signUp(s, 'ada');
    clock += 1000;
    const bob = await signUp(s, 'bob');
    await call(s, '/api/progress', { method: 'PUT', token: ada.token, body: { tutorial: ['t1', 't2', 't3'], practice: ['p1'], chapter: 'ch-4' } });
    clock += 1000;
    await call(s, '/api/progress', { method: 'PUT', token: bob.token, body: { tutorial: ['t1'] } });
    const rows = (await adminCall(s, { key: ADMIN })).data.users;
    eq(rows[0].user, 'bob', 'the most recently seen account is listed first');
    ok(rows.every((r, i) => i === 0 || rows[i - 1].seen >= r.seen), 'the whole list runs newest-seen first');
    const a = rows.find(r => r.user === 'ada');
    eq(a.lessons, 3, 'finished lessons are counted');
    eq(a.practice, 1, 'practice is counted separately');
    eq(a.done, 4, 'done is the two added together');
    eq(a.chapter, 'ch-4', 'the lesson the person has reached is reported');
    ok(a.updated !== null, 'the row says when progress last moved');
    ok(bob.token !== ada.token, 'sanity: two accounts, two sessions');
  }

  {
    // A session token is not an admin key. This is the mistake worth guarding against: the
    // console and the course share an origin, so a stolen course session must buy nothing here.
    const s = fresh();
    const ada = await signUp(s, 'ada');
    eq((await adminCall(s, { key: ada.token })).status, 404, 'a valid session token is not an admin key');
  }

  {
    // Guessing the key is rate-limited like everything else that takes a secret.
    const s = fresh();
    await signUp(s, 'ada');
    let last = 0;
    for (let i = 0; i < 8; i++) last = (await adminCall(s, { key: 'guess' + i })).status;
    eq(last, 429, 'repeated wrong keys are throttled');
    eq((await adminCall(s, { key: ADMIN })).status, 429, 'and the throttle holds even for the right key');
  }
}

// ---------------------------------------------------------------------------------------------------
// the labs column: progress belonging to the other labs on this origin
// ---------------------------------------------------------------------------------------------------
{
  const putLabs = (s, token, labs) => call(s, '/api/progress', { method: 'PUT', token, body: { labs } });
  const getLabs = async (s, token) => (await call(s, '/api/progress', { method: 'GET', token })).data.progress.labs;

  {
    const s = fresh();
    const ada = await signUp(s, 'ada');
    eq(JSON.stringify(await getLabs(s, ada.token)), '{}', 'a new account carries no other-lab progress');

    const r = await putLabs(s, ada.token, { latin: { updated: 1000, data: { xp: 40, best: { 'cat-1.1': 90 } } } });
    eq(r.status, 200, 'a lab blob is accepted');
    eq(r.data.progress.labs.latin.data.xp, 40, 'and comes back');
    eq(r.data.progress.labs.latin.updated, 1000, 'with the timestamp the client set, not the server clock');

    /* The server must not look inside, so an arbitrary shape has to survive untouched. */
    const odd = { nested: { deep: [1, 2, { x: null }] }, 'a key with spaces': true, n: -3.5 };
    await putLabs(s, ada.token, { latin: { updated: 2000, data: odd } });
    eq(JSON.stringify((await getLabs(s, ada.token)).latin.data), JSON.stringify(odd),
      'the blob is stored verbatim — the server never reshapes what it does not understand');
  }

  {
    /* The rule that matters: a device that has been offline must not be able to roll the
       account back when it reconnects. */
    const s = fresh();
    const ada = await signUp(s, 'ada');
    await putLabs(s, ada.token, { latin: { updated: 5000, data: { xp: 900 } } });

    await putLabs(s, ada.token, { latin: { updated: 4000, data: { xp: 10 } } });
    eq((await getLabs(s, ada.token)).latin.data.xp, 900, 'an older blob does not overwrite a newer one');
    eq((await getLabs(s, ada.token)).latin.updated, 5000, 'and the stored timestamp stands');

    await putLabs(s, ada.token, { latin: { updated: 5000, data: { xp: 950 } } });
    eq((await getLabs(s, ada.token)).latin.data.xp, 950, 'the same timestamp is accepted, so a client that merged and pushed back wins');

    await putLabs(s, ada.token, { latin: { updated: 6000, data: { xp: 1000 } } });
    eq((await getLabs(s, ada.token)).latin.data.xp, 1000, 'and a newer one is taken');
  }

  {
    /* Each lab is independent, and writing one must not disturb another. */
    const s = fresh();
    const ada = await signUp(s, 'ada');
    await putLabs(s, ada.token, { latin: { updated: 1000, data: 'L' }, chem: { updated: 1000, data: 'C' } });
    await putLabs(s, ada.token, { latin: { updated: 2000, data: 'L2' } });
    const labs = await getLabs(s, ada.token);
    eq(labs.latin.data, 'L2', 'the lab that was written changed');
    eq(labs.chem.data, 'C', 'and the one that was not is untouched');

    /* A Linux Lab push carries no labs key at all, and must not wipe the column. */
    await call(s, '/api/progress', { method: 'PUT', token: ada.token, body: { tutorial: ['t1'] } });
    const after = (await call(s, '/api/progress', { method: 'GET', token: ada.token })).data.progress;
    eq(after.labs.latin.data, 'L2', 'a push with no labs key leaves the other labs alone');
    eq(after.tutorial.length, 1, 'while still recording its own progress');
  }

  {
    /* Rubbish must be refused rather than stored, since this column is opaque and therefore
       the one place where nothing downstream would notice. */
    const s = fresh();
    const ada = await signUp(s, 'ada');
    await putLabs(s, ada.token, { latin: { updated: 1000, data: 'good' } });
    const rubbish = [
      ['UPPER', { UPPER: { updated: 2000, data: 'x' } }],
      ['a name that is far too long to be a lab', { 'a-name-that-is-far-too-long-to-be-a-lab': { updated: 2000, data: 'x' } }],
      ['no timestamp', { other: { data: 'x' } }],
      ['a timestamp that is not a number', { other: { updated: 'soon', data: 'x' } }],
      ['a negative timestamp', { other: { updated: -1, data: 'x' } }],
      ['an entry that is not an object', { other: 'x' }],
      ['a null entry', { other: null }],
    ];
    for (const [what, labs] of rubbish) {
      await putLabs(s, ada.token, labs);
      const got = await getLabs(s, ada.token);
      ok(!('other' in got) && !('UPPER' in got), `${what} is refused`);
      eq(got.latin.data, 'good', `and ${what} leaves what was already stored alone`);
    }
    await putLabs(s, ada.token, { latin: { updated: 3000 } });
    eq((await getLabs(s, ada.token)).latin.data, null, 'a blob with no data at all stores null rather than undefined');
  }

  {
    /* The cap. An opaque column with no limit is an invitation. */
    const s = fresh();
    const ada = await signUp(s, 'ada');
    await putLabs(s, ada.token, { latin: { updated: 1000, data: 'small' } });
    const huge = 'x'.repeat(200 * 1024);
    await putLabs(s, ada.token, { latin: { updated: 2000, data: huge } });
    eq((await getLabs(s, ada.token)).latin.data, 'small', 'a blob past the cap is refused, keeping what was there');

    /* And a realistic full Latin Lab account is comfortably inside it. */
    const best = {};
    for (let i = 0; i < 1372; i++) best['passage-' + i + '.1'] = { pct: 100, at: 1797000000000 };
    await putLabs(s, ada.token, { latin: { updated: 3000, data: { xp: 98000, best } } });
    eq(Object.keys((await getLabs(s, ada.token)).latin.data.best).length, 1372,
      'a finished account — 1,372 scores, about 85 KB — fits well inside the cap');
  }

  {
    /* Another account's blob is not reachable, which is the whole point of the session check. */
    const s = fresh();
    const ada = await signUp(s, 'ada');
    const bob = await signUp(s, 'bob');
    await putLabs(s, ada.token, { latin: { updated: 1000, data: 'ada only' } });
    eq(JSON.stringify(await getLabs(s, bob.token)), '{}', "one account cannot see another's lab progress");
    const noToken = await call(s, '/api/progress', { method: 'PUT', body: { labs: { latin: { updated: 1, data: 'x' } } } });
    eq(noToken.status, 401, 'and writing one needs a session');
  }
}

console.log(`auth: ${checks} checks across the API, the crypto and ${AUTH_LANGS.length} languages, ${problems} problems`);
process.exit(problems ? 1 : 0);

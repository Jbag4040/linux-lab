/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The lab host with a stand-in for Docker: ownership, tickets, limits, expiry and hostile input.
import test from 'node:test';
import assert from 'node:assert/strict';
import { generateKeyPairSync } from 'node:crypto';
import { buildServer } from '../src/server.js';
import { loadConfig } from '../src/config.js';
import { containerOptions } from '../src/docker.js';
import { config, token, fakeDriver, client, until, ORIGIN, pair } from './helpers.mjs';

async function host(t, env, extra = {}) { let shift = 0; const driver = fakeDriver(), log = [], cfg = config(env), app = await buildServer({ cfg, driver, audit: (e, d) => log.push([e, d]), now: () => Date.now() + shift, ...extra }); const base = await app.listen({ host: '127.0.0.1', port: 0 }); t.after(() => app.close()); return { app, driver, log, cfg, ...client(app, base), skip: ms => { shift += ms; } }; }

test('configuration refuses unsafe values', () => {
  const pub = pair.publicKey.export({ type: 'spki', format: 'pem' }), priv = pair.privateKey.export({ type: 'pkcs8', format: 'pem' });
  for (const [env, why] of [[{ LAB_PUBLIC_KEY: pub }, /LAB_ORIGINS/], [{ LAB_ORIGINS: '*', LAB_PUBLIC_KEY: pub }, /LAB_ORIGINS/], [{ LAB_ORIGINS: ORIGIN + '/', LAB_PUBLIC_KEY: pub }, /exact origin/], [{ LAB_ORIGINS: ORIGIN }, /PUBLIC_KEY/], [{ LAB_ORIGINS: ORIGIN, LAB_PUBLIC_KEY: priv }, /private key/], [{ LAB_ORIGINS: ORIGIN, LAB_PUBLIC_KEY: pub, LAB_NETWORK: 'bridge' }, /only "none"/], [{ LAB_ORIGINS: ORIGIN, LAB_PUBLIC_KEY: pub, LAB_MEMORY_MB: 'lots' }, /LAB_MEMORY_MB/], [{ LAB_ORIGINS: ORIGIN, LAB_PUBLIC_KEY: pub, LAB_CPUS: 'all' }, /LAB_CPUS/]]) assert.throws(() => loadConfig(env), why);
  assert.equal(loadConfig({ LAB_ORIGINS: ORIGIN, LAB_PUBLIC_KEY: pub }).host, '127.0.0.1');
});
test('container options never loosen', () => {
  const o = containerOptions(config(), { id: 'x', user: 'ada' }), h = o.HostConfig;
  assert.equal(h.Privileged, false); assert.deepEqual(h.CapDrop, ['ALL']); assert.equal(h.CapAdd, undefined); assert.equal(h.NetworkMode, 'none'); assert.deepEqual(h.Binds, []); assert.equal(h.Mounts, undefined); assert.deepEqual(h.Devices, []); assert.equal(h.ReadonlyRootfs, true); assert.ok(h.SecurityOpt.includes('no-new-privileges:true')); assert.equal(h.PidMode, undefined); assert.notEqual(o.User.split(':')[0], '0'); assert.equal(h.Memory, h.MemorySwap); assert.equal(h.NanoCpus, 1e9); assert.equal(h.Memory, 512 * 1024 * 1024);
});
test('every route needs a valid token from the right website', async t => {
  const h = await host(t);
  for (const [m, p] of [['GET', '/labs/mine'], ['POST', '/labs'], ['DELETE', '/labs/x'], ['POST', '/labs/x/ticket'], ['POST', '/labs/x/reset'], ['POST', '/vms'], ['GET', '/admin/labs']]) assert.equal((await h.api(m, p)).s, 401, `${m} ${p}`);
  const now = Math.floor(Date.now() / 1000);
  for (const [bad, why] of [[token('ada', { exp: now - 1 }), 'expired'], [token('ada', { aud: 'x' }), 'audience'], [token('ada', { iss: 'x' }), 'issuer'], [token('ada', { exp: now + 86400 }), 'too long-lived'], [token('../etc'), 'user name'], [token('ada', {}, generateKeyPairSync('ed25519').privateKey), 'foreign key'], ['a.b.c', 'garbage']]) assert.equal((await h.api('POST', '/labs', bad)).s, 401, why);
  assert.equal((await h.api('GET', '/labs/mine', token('ada'), { origin: 'https://evil.test' })).s, 403);
  assert.equal((await h.api('GET', '/health')).h.get('access-control-allow-origin'), ORIGIN);
  assert.equal(h.driver.boxes.length, 0);
});
test('one lab per student, and a ceiling for the machine', async t => {
  const h = await host(t, { LAB_MAX_LABS: '2' }), two = await Promise.all([h.api('POST', '/labs', token('ada')), h.api('POST', '/labs', token('ada'))]);
  assert.deepEqual(two.map(x => x.s).sort(), [201, 409]); assert.equal(h.driver.boxes.length, 1);
  assert.equal((await h.api('POST', '/labs', token('bob'))).s, 201); assert.deepEqual((await h.api('POST', '/labs', token('cy'))).d, { error: 'full' });
  assert.equal((await h.api('GET', '/health')).d.free, 0);
});
test('students cannot see, open, reset or end the lab of somebody else', async t => {
  const h = await host(t), { lab } = await h.open(token('ada')), bob = token('bob');
  for (const [m, p] of [['POST', `/labs/${lab.id}/ticket`], ['POST', `/labs/${lab.id}/reset`], ['DELETE', `/labs/${lab.id}`]]) assert.deepEqual((await h.api(m, p, bob)).d, { error: 'noLab' });
  assert.equal((await h.api('GET', '/labs/mine', bob)).d.lab, null); assert.equal((await h.api('GET', '/admin/labs', bob)).s, 404); assert.equal((await h.api('DELETE', `/admin/labs/${lab.id}`, bob)).s, 404);
  assert.equal(h.driver.boxes[0].destroyed, 0);
});
test('a ticket works once, for seconds, and only in the first message', async t => {
  const h = await host(t), ada = token('ada'), lab = (await h.api('POST', '/labs', ada)).d.lab, get = async () => (await h.api('POST', `/labs/${lab.id}/ticket`, ada)).d.ticket;
  const k = await get(), a = h.term(k); await until(() => a.msgs[0]?.t === 'ready'); const b = h.term(k); await until(() => b.code); assert.equal(b.code, 4401); assert.equal(a.code, null);
  const old = await get(); h.skip(31000); const c = h.term(old); await until(() => c.code); assert.equal(c.code, 4401);
  for (const first of [{ t: 'in', d: 'ls\n' }, { t: 'ticket' }, { t: 'ticket', ticket: 'x' }]) { const d = h.term(); d.ws.on('open', () => d.send(first)); await until(() => d.code); assert.equal(d.code, 4401); }
  for (const origin of ['https://evil.test', null]) { const d = h.term(await get(), { origin }); await until(() => d.code); assert.equal(d.code, origin ? 1006 : 4403); assert.equal(d.msgs.length <= 1 && d.msgs[0]?.t !== 'ready', true); } // a foreign site is refused before the upgrade
});
test('typing, resizing, reconnecting and taking over', async t => {
  const h = await host(t), ada = token('ada'), { lab, t: a } = await h.open(ada), box = h.driver.boxes[0];
  a.type('hello'); await until(() => a.out === 'hello'); a.send({ t: 'size', c: 100, r: 30 }); a.send({ t: 'size', c: 99999, r: 1 }); a.type('!'); await until(() => a.out === 'hello!'); assert.deepEqual(box.sizes, [[100, 30]]);
  const b = h.term((await h.api('POST', `/labs/${lab.id}/ticket`, ada)).d.ticket); await until(() => b.out === 'hello!'); assert.equal(a.msgs[0].replay, false); assert.equal(b.msgs[0].replay, true); await until(() => a.code); assert.equal(a.code, 4000); assert.deepEqual(a.msgs.at(-1), { t: 'end', why: 'moved' });
  b.ws.close(); await until(() => b.code); assert.equal(box.destroyed, 0); assert.equal((await h.api('GET', '/labs/mine', ada)).d.lab.id, lab.id);
});
test('hostile messages end the connection, not the server', async t => {
  const h = await host(t), ada = token('ada'), { lab, t: a } = await h.open(ada); a.ws.send('{{{'); await until(() => a.code); assert.equal(a.code, 4400);
  const again = async () => { const x = h.term((await h.api('POST', `/labs/${lab.id}/ticket`, ada)).d.ticket); await until(() => x.msgs[0]); return x; };
  const b = await again(); b.type('x'.repeat(20000)); await until(() => b.code); assert.equal(b.code, 1009);
  const c = await again(); for (let i = 0; i < 12; i++) c.type('x'.repeat(15000)); await until(() => c.code); assert.equal(c.code, 4429);
  const d = await again(); d.ws.send(Buffer.from([1, 2, 3])); await until(() => d.code); assert.equal(d.code, 4400);
  assert.equal((await h.api('GET', '/health')).s, 200);
});
test('idle and overlong labs are removed, and busy ones are not', async t => {
  const h = await host(t), { t: a } = await h.open(token('ada')); await h.open(token('bob'));
  h.skip(14 * 60000); a.type('x'); await until(() => a.out); await h.app.labs.sweep(); assert.equal(h.app.labs.size, 2);
  h.skip(2 * 60000); await h.app.labs.sweep(); assert.deepEqual(h.app.labs.list().map(l => l.user), ['ada']);
  for (let i = 0; i < 11; i++) { h.skip(10 * 60000); a.type('x'); await new Promise(r => setTimeout(r, 20)); await h.app.labs.sweep(); }
  assert.equal(h.app.labs.size, 0); assert.ok(h.driver.boxes.every(b => b.destroyed)); assert.deepEqual(h.log.filter(l => l[0] === 'end').map(l => l[1].why), ['idle', 'expired']);
});
test('reset, exit, admin end and shutdown clean up', async t => {
  const h = await host(t), ada = token('ada'), { lab } = await h.open(ada), r = await h.api('POST', `/labs/${lab.id}/reset`, ada); assert.equal(r.s, 200); assert.notEqual(r.d.lab.id, lab.id); assert.equal(h.driver.boxes[0].destroyed, 1);
  h.driver.boxes[1].stream.push(null); await until(() => h.app.labs.size === 0);
  const { lab: l3, t: c } = await h.open(ada), boss = token('jon', { role: 'admin' }); assert.equal((await h.api('GET', '/admin/labs', boss)).d.labs[0].user, 'ada'); assert.equal((await h.api('DELETE', `/admin/labs/${l3.id}`, boss)).s, 200); await until(() => c.code); assert.equal(c.msgs.at(-1).why, 'admin');
  await h.api('POST', '/labs', token('bob')); await h.app.close(); assert.ok(h.driver.boxes.every(b => b.destroyed));
});
test('starting too often is refused, a failed start leaves nothing behind, and VMs are honestly off', async t => {
  const h = await host(t), ada = token('ada'); for (let i = 0; i < 6; i++) { const l = (await h.api('POST', '/labs', ada)).d.lab; await h.api('DELETE', `/labs/${l.id}`, ada); } assert.equal((await h.api('POST', '/labs', ada)).s, 429);
  h.driver.start = async () => { throw new Error('no space'); }; const f = await h.api('POST', '/labs', token('bob')); assert.deepEqual([f.s, f.d], [502, { error: 'start' }]); assert.equal(h.app.labs.size, 0);
  assert.deepEqual((await h.api('POST', '/vms', ada)).d, { error: 'vmDisabled' });
  assert.ok(!JSON.stringify(h.log).includes('hello'));
});

/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The lab host with real containers. Needs Docker and the student image (npm run build-image).
// These tests behave like a curious or malicious student and check that the machine holds.
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import Docker from 'dockerode';
import { buildServer } from '../src/server.js';
import { dockerDriver } from '../src/docker.js';
import { config, token, client, until } from './helpers.mjs';

const docker = new Docker(), cfg = config({ LAB_ALLOW_NO_USERNS: process.env.LAB_ALLOW_NO_USERNS ?? '', LAB_MAX_LABS: '4', LAB_MEMORY_MB: '256', LAB_HOME_MB: '32', LAB_IMAGE: process.env.LAB_IMAGE ?? '' }), log = []; let app, h, driver, n = 0;
const mine = async () => (await docker.listContainers({ all: true, filters: { label: ['dev.linux-lab.session'] } }));
before(async () => { driver = dockerDriver(cfg); await driver.ready(); await driver.removeLeftovers(); app = await buildServer({ cfg, driver, audit: (e, d) => log.push([e, d]) }); h = client(app, await app.listen({ host: '127.0.0.1', port: 0 })); });
after(async () => { await app.close(); assert.equal((await mine()).length, 0, 'nothing is left behind'); });
// Runs a command in the terminal and returns what it printed.
async function run(t, cmd, ms = 15000) { const k = `E${++n}D`; const from = t.out.length; t.type(`${cmd}; echo ${k.slice(0, -1)}""D:$?\n`); await until(() => new RegExp(`${k}:\\d+`).test(t.out.slice(from)), ms); const s = t.out.slice(from).replace(/\x1b\[[?\d;]*[a-zA-Z]|\r/g, ''); return s.slice(s.indexOf('\n') + 1, s.lastIndexOf(k)).trim(); }

test('a student gets a real, separate and powerless Linux machine', async () => {
  const { lab, t } = await h.open(token('ada')); await until(() => /\$ $/.test(t.out)); assert.match(t.out, /Real Ubuntu/);
  assert.match(await run(t, 'cat /etc/os-release'), /Ubuntu 24\.04/); assert.equal(await run(t, 'id -u'), '10001'); assert.equal(await run(t, 'hostname'), 'linux-lab');
  assert.match(await run(t, 'grep -E "CapEff|CapBnd|NoNewPrivs|Seccomp:" /proc/self/status | tr -d "\\t "'), /CapEff:0+\n?CapBnd:0+\n?NoNewPrivs:1\n?Seccomp:2/);
  assert.equal(await run(t, 'find / -xdev -perm /6000 -type f 2>/dev/null | wc -l'), '0');
  assert.equal(await run(t, 'ls /sys/class/net'), 'lo'); assert.match(await run(t, 'exec 3<>/dev/tcp/1.1.1.1/53'), /unreachable/i);
  assert.equal(await run(t, 'ls /var/run/docker.sock /run/docker.sock 2>/dev/null | wc -l'), '0'); assert.match(await run(t, 'touch /etc/x /usr/x'), /Read-only file system/);
  assert.match(await run(t, 'mount -t tmpfs x /tmp 2>&1 || unshare -U id 2>&1'), /denied|not permitted|must be|superuser/i); assert.match(await run(t, 'echo 1 > /proc/sys/kernel/panic'), /Read-only|denied/i);
  assert.equal(await run(t, 'ps -e --no-headers | grep -vcE "bash|ps|grep|init"'), '0');
  await run(t, 'cp /bin/true /tmp/t'); assert.match(await run(t, '/tmp/t'), /denied/i);
  assert.equal(await run(t, 'echo keep > ~/file; cat ~/file'), 'keep');
  await h.api('DELETE', `/labs/${lab.id}`, token('ada')); assert.equal((await mine()).length, 0);
});
test('memory, processes, storage and processor are limited, and the others keep working', async () => {
  const { t: a } = await h.open(token('ada')), { t: b } = await h.open(token('bob')); await until(() => /\$ $/.test(b.out));
  assert.match(await run(a, 'python3 -c "x=bytearray(400*1024*1024)"; true', 30000), /Killed|^$|MemoryError/); assert.equal(await run(a, 'echo alive'), 'alive');
  assert.match(await run(a, 'dd if=/dev/zero of=~/big bs=1M count=100 2>&1 | grep -c "No space left"'), /^1$/); assert.ok(+(await run(a, 'du -sm ~/big | cut -f1')) <= 32); await run(a, 'rm ~/big');
  assert.match(await run(a, '(for i in $(seq 300); do sleep 3 & done) 2>&1 | grep -m1 -i "resource temporarily"; true', 40000), /Resource temporarily unavailable/);
  assert.equal(await run(b, 'echo unaffected'), 'unaffected');
  assert.equal(await run(b, 'ls /home; ls ~ | wc -l'), 'student\n0'); assert.equal(await run(b, 'ps -e --no-headers | grep -c sleep'), '0');
  const c = (await mine()).find(x => x.Labels['dev.linux-lab.user'] === 'bob'), i = await docker.getContainer(c.Id).inspect(); assert.equal(i.HostConfig.NanoCpus, 1e9); assert.equal(i.HostConfig.Memory, 256 * 1024 * 1024); assert.equal(i.HostConfig.Privileged, false); assert.equal(i.Mounts.filter(m => m.Type === 'bind').length, 0);
});
test('the shell survives a lost connection, and Ctrl-P belongs to the student', async () => {
  const ada = token('ada'), lab = (await h.api('GET', '/labs/mine', ada)).d.lab, again = async () => { const x = h.term((await h.api('POST', `/labs/${lab.id}/ticket`, ada)).d.ticket); await until(() => x.msgs[0]); return x; };
  const a = await again(); await run(a, 'WORD=remembered; cd /usr'); a.ws.close(); await until(() => a.code);
  const b = await again(); assert.match(b.out, /remembered/); assert.equal(await run(b, 'echo $WORD $PWD'), 'remembered /usr');
  await run(b, 'echo from-history'); const at = b.out.length; b.type('\x10'); await until(() => /from-history/.test(b.out.slice(at))); b.type('\x03');
  b.send({ t: 'size', c: 101, r: 33 }); await new Promise(r => setTimeout(r, 300)); assert.equal(await run(b, 'stty size'), '33 101');
});
test('a flood of output with nobody reading does not fill the memory of the host', async () => {
  const ada = token('ada'), lab = (await h.api('GET', '/labs/mine', ada)).d.lab, t = h.term((await h.api('POST', `/labs/${lab.id}/ticket`, ada)).d.ticket); await until(() => t.msgs[0]);
  t.type('yes flood\n'); await until(() => t.out.length > 500000); t.ws.pause(); const m0 = process.memoryUsage().rss; await new Promise(r => setTimeout(r, 4000)); assert.ok(process.memoryUsage().rss - m0 < 120e6, 'memory stays flat');
  assert.equal((await h.api('GET', '/health')).s, 200); t.ws.terminate();
  const b = h.term((await h.api('POST', `/labs/${lab.id}/ticket`, ada)).d.ticket); await until(() => b.msgs[0]); b.type('\x03'); assert.match(await run(b, 'echo back', 20000), /(^|\n)back$/);
});
test('typing exit ends the lab, and leftovers of a crash are removed', async () => {
  const bob = token('bob'), lab = (await h.api('GET', '/labs/mine', bob)).d.lab, t = h.term((await h.api('POST', `/labs/${lab.id}/ticket`, bob)).d.ticket); await until(() => t.msgs[0]);
  t.type('exit\n'); await until(() => t.code); assert.equal(t.msgs.at(-1).why, 'exit'); assert.equal((await h.api('GET', '/labs/mine', bob)).d.lab, null);
  const lost = await driver.start({ id: 'lost', user: 'ghost' }); lost.stream.destroy(); const other = await docker.createContainer({ Image: cfg.image, Cmd: ['true'] });
  assert.ok(await driver.removeLeftovers() >= 1); assert.ok(await docker.getContainer(other.id).inspect(), 'containers of other programs are not touched'); await other.remove();
  assert.ok(!JSON.stringify(log).includes('remembered'), 'the audit log never contains what was typed');
});

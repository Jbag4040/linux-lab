/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Decides who may use real Linux machines, from your own terminal.
//   node worker/lab-access.mjs list
//   node worker/lab-access.mjs approve NAME      (add --admin for yourself)
//   node worker/lab-access.mjs suspend NAME
// The admin key is read from the environment variable LAB_ADMIN_KEY, so it never appears in the command itself.
const API = process.env.LAB_API || 'https://linux-lab-api.jmayo-dev.workers.dev', key = process.env.LAB_ADMIN_KEY;
const [cmd, name, flag] = process.argv.slice(2), stop = t => { console.error(t); process.exit(1); };
if (!key) stop('Set LAB_ADMIN_KEY to the ADMIN_KEY of the Worker first.');
if (!['list', 'approve', 'suspend'].includes(cmd) || (cmd !== 'list' && !name)) stop('usage: lab-access.mjs list | approve NAME [--admin] | suspend NAME');
const list = cmd === 'list';
const res = await fetch(`${API}/api/admin/lab`, { method: list ? 'GET' : 'PUT', headers: { authorization: `Bearer ${key}`, origin: process.env.LAB_SITE || 'https://jmayo-dev.com', 'content-type': 'application/json' }, body: list ? undefined : JSON.stringify({ user: name, status: cmd === 'approve' ? 'approved' : 'suspended', role: flag === '--admin' ? 'admin' : 'student' }) });
const out = await res.json().catch(() => ({}));
if (!res.ok) stop(`Refused: ${{ notFound: 'the admin key is wrong, or ADMIN_KEY is not set on the Worker', noUser: `there is no account called ${name}`, tooMany: 'too many attempts, wait 15 minutes' }[out.error] ?? out.error ?? res.status}`);
if (list) console.table(out.people.map(p => ({ name: p.name, status: p.status, role: p.role, since: new Date(p.updated).toISOString().slice(0, 16) }))); else console.log(`${out.user}: ${out.status} (${out.role})`);
if (cmd === 'suspend') console.log('No new access from now on. A lab that is already running ends within its time limit, or at once with DELETE /admin/labs/ID on the lab host.');

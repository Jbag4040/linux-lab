/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The Server Administration course (js/servercourse.js):
//  - every lesson, scenario and project starts unsolved and is solved by its reference solution, which is also its hint,
//  - scenarios with a checklist start with every point open, and each solution command exists in the simulated shell,
//  - lessons do not depend on the ones before them, because each brings its own setup,
//  - ids are unique, also against the Linux tutorial, since both courses share one progress list,
//  - every chapter of the skills guide is there, with a title in every language.
import { createShell } from '../js/shell.js';
import { chapters } from '../js/chapters.js';
import { PRACTICE, IMPOSSIBLE } from '../js/practice.js';
import { serverChapters } from '../js/servercourse.js';
import { LANGS } from '../js/i18n.js';

let bad = 0; const fail = (id, why, extra) => { bad++; console.log('FAIL', id, why, extra ?? ''); };
const verbose = process.argv[2];
const items = serverChapters.flatMap(c => c.items), taken = new Set([...chapters.flatMap(c => c.items), ...PRACTICE, ...IMPOSSIBLE].map(x => x.id));
if (serverChapters.length !== 12) fail('course', `expected the 10 chapters of the guide, difficult customers and the home lab, found ${serverChapters.length}`);
for (const c of serverChapters) { for (const [l] of LANGS) if (!c.title[l]) fail(c.id, 'has no title in ' + l); if (!c.items[0].reading) fail(c.id, 'should start with a reading'); if (!c.items.some(x => x.setup && !x.prep)) fail(c.id, 'has no scenario'); }

for (const it of items) {
  if (taken.has(it.id)) fail(it.id, 'duplicate id'); taken.add(it.id);
  if (!it.title || !it.body?.trim()) fail(it.id, 'has no title or body');
  if ((it.body.match(/`/g) ?? []).length % 2 || (it.body.match(/\*\*/g) ?? []).length % 2) fail(it.id, 'unbalanced ` or ** in the body');
  if (it.reading) continue;
  if (it.talk) { // a conversation: three answers with an effect and a note, a good one and a harmful one, and the good one is not simply the longest
    if (!it.talk.who || it.talk.steps.length < 3) fail(it.id, 'the conversation is too short');
    it.talk.steps.forEach((s, i) => { const o = s.opts, len = f => Math.max(...o.filter(f).map(x => x.t.length)); if (!s.say || o.length !== 3 || o.some(x => !x.t || !x.re || !x.note)) fail(it.id, `step ${i + 1} is not complete`); if (!o.some(x => x.v === 2) || !o.some(x => x.v === 0)) fail(it.id, `step ${i + 1} needs a good and a harmful answer`); if (len(x => x.v === 2) > 1.6 * len(x => x.v !== 2)) fail(it.id, `step ${i + 1}: the good answer gives itself away by its length`); });
    if (!it.tasks) continue;
  }
  if (!it.task && !it.tasks?.length) fail(it.id, 'has nothing to do');
  if (it.task && (it.task.match(/<code>/g) ?? []).length !== (it.task.match(/<\/code>/g) ?? []).length) fail(it.id, 'unbalanced <code> in the task');
  const sh = createShell(); sh.setUser('tester'); sh.reset(it.setup);
  if (sh.view.history.length) fail(it.id, 'the setup leaves traces in the history');
  if (it.check(sh.view)) fail(it.id, 'already solved before any command is typed');
  it.tasks?.forEach((t, i) => { if (t.check(sh.view)) fail(it.id, `point ${i + 1} is already solved at the start`); });
  if (it.talk) { for (const v of [0, 2]) { sh.view.talk = { ...it.talk, picks: it.talk.steps.map(s => s.opts.findIndex(o => o.v === v)) }; if (it.tasks[0].check(sh.view) !== (v === 2)) fail(it.id, 'the conversation is judged wrongly'); } }
  const outs = it.solution.map(c => [c, sh.run(c)]);
  if (verbose === it.id) for (const [c, o] of outs) console.log(`$ ${c}\n${o}`);
  if (!it.check(sh.view)) fail(it.id, 'the reference solution does not solve it', { open: it.tasks?.map((t, i) => (t.check(sh.view) ? null : i + 1)).filter(Boolean), last: outs.slice(-3) });
  if (sh.view.unknown.length) fail(it.id, 'the solution uses a command that does not exist', sh.view.unknown);
  if (!it.steps?.length) fail(it.id, 'has no hint steps');
}
// Odd input must never crash the new tools: a crash here is a crash in a learner's browser tab.
let n = 0; const crash = new Map();
const NEW = 'aws docker terraform jq nginx sshd ln readlink tee tar rsync certbot timedatectl lsblk parted mkfs.ext4 blkid mount umount df ps awk visudo sftp wg wg-quick ipcalc networkctl resolvectl ip sysctl nft iptables tcpdump aa-status google-authenticator auditctl ausearch promtool git python3 ansible ansible-playbook ansible-inventory restic pg_dump createdb dropdb psql kubectl virsh ssh scp systemctl journalctl curl apt vmstat iostat iotop'.split(' ');
const ODD = ['', '-', '--', '-x', '/', '..', 'nope', '*', 'a b c', '""', "'", '$x', '-n -5', '--help', '|', '>', '$(echo)', '-f', '-f /', '-i', '-c', '-m', '-a', '-r', '-r x -p y', '-L', '-J', '-J x y', '--query', '--query [', '[?', '.a[', '{print', "'{print $}'", "'BEGIN{'", 'get', 'get pods', 'delete pod', 'set image', 'rollout undo', 'apply -f', 'scale x', 'ec2', 'ec2 run-instances', 's3 cp', 's3 cp a s3://b', 's3 sync s3:// x', 'iam', 'compose', 'compose up -d', 'build .', 'build -t', 'run -d -p x y', 'login', 'push x', 'check config /etc', 'check rules x', 'add', 'commit -m', 'revert HEAD', 'remote add', 'init', 'start', 'reload nginx', 'enable --now nope', 'status shop', 'up x', 'rocky01', 'deploy@rocky01 sudo', "deploy@rocky01 'x", 'deploy@app01 sed -i', '10.0.0.0/33', 'link add', 'addr add x dev y', '-xzf', '-czf x', '-tzf /etc/fstab', 'http://', 'https://shop.example.com', 'localhost:99999', '-w x -k y', 'a:b c:d', '-s /etc /x', '-sfn a b/c/d'];
for (const it of [{}, items.find(x => x.id === 'hl-final'), items.find(x => x.id === 'au-sc-fleet')]) {
  const sh = createShell(); sh.setUser('tester'); sh.reset(it.setup); sh.run('aws login'); sh.run('aws configure set region us-east-1'); sh.run('sudo apt update'); sh.run('sudo apt install ansible restic prometheus tcpdump certbot');
  for (const c of NEW) for (const a of ODD) for (const s of ['', 'sudo ', 'echo x | ']) { const line = `${s}${c} ${a}`.trim(); n++; try { const r = sh.run(line); if (r !== undefined && typeof r !== 'string') throw new Error('returned ' + typeof r); sh.view.disk; } catch (e) { const k = c + '|' + e.message.slice(0, 90); if (!crash.has(k)) crash.set(k, line); } }
  for (const x of items.filter(y => !y.reading && y.solution)) for (const t of [x, ...(x.tasks ?? [])]) try { t.check(sh.view); } catch (e) { crash.set('check ' + x.id + '|' + e.message, ''); }
}
for (const [k, l] of crash) fail('crash', k, l);
const work = items.filter(x => !x.reading);
console.log(`server: ${serverChapters.length} chapters, ${items.length - work.length} readings, ${work.length} lessons and scenarios solved by their own hints, ${n} odd commands, ${bad} problems`);
process.exit(bad ? 1 : 0);

/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Checks the practice scenarios without a browser:
//  1. Structure: exactly 20 scenarios, levels in order (easy to difficult), every stage has text and 3 non-empty hints.
//  2. Behaviour: following the hints solves the scenario. For every stage, the commands in its level-3 hint (the
//     back-ticked parts) are run in a fresh lab, one stage after the next, and we check that
//       - no stage is solved before any command is typed,
//       - after stage k's commands, stages 1..k are ticked and stages k+1.. are not,
//       - at the end the whole scenario check passes.
//     A few stages need a different command line than the one printed in the hint (for example a path that contains
//     the learner's own user name); those are listed in OVERRIDE.
//  3. Translations: every scenario has every language, with the same number of stages and hints, and back-ticked
//     commands that are identical to the English ones (commands are never translated).
import { createShell } from '../js/shell.js';
import { PRACTICE, IMPOSSIBLE, practiceChapters } from '../js/practice.js';
import { LANGS } from '../js/i18n.js';
import { trp, loadTexts } from '../js/i18n-texts.js';
for (const [l] of LANGS) if (!await loadTexts(l)) throw new Error('no texts: ' + l);

let bad = 0, checked = 0;
const fail = (id, why, extra) => { bad++; console.log('FAIL', id, why, extra ?? ''); };

// Stage commands that cannot be taken from the hint text. { scenarioId: { stageIndex: [commands] } }
const OVERRIDE = {};

// The back-ticked pieces of a level-3 hint, in order. "(or `x`)" alternatives are ignored.
const cmdsOf = hint => [...hint.split(/\((?:or|oder|o|vel)\b/)[0].matchAll(/`([^`]+)`/g)].map(m => m[1]);
const ticks = s => [...String(s).matchAll(/`([^`]+)`/g)].map(m => m[1]);

// ---- 1. Structure
const PARTIAL = !!process.env.PRACTICE_PARTIAL; // while batches are being written, skip the totals
if (!PARTIAL && PRACTICE.length !== 20) fail('all', `expected 20 scenarios, found ${PRACTICE.length}`);
const ids = new Set();
let lastTier = 0;
for (const s of PRACTICE) {
  if (ids.has(s.id)) fail(s.id, 'duplicate id');
  ids.add(s.id);
  if (s.tier < lastTier) fail(s.id, 'levels are not in order of difficulty');
  lastTier = s.tier;
  if (!s.title || !s.body || !s.setup) fail(s.id, 'missing title, body or setup');
  if (s.tasks.length < 2) fail(s.id, 'a scenario needs at least two stages');
  if (s.stageHints.length !== s.tasks.length) fail(s.id, 'hints and stages do not line up');
  s.stageHints.forEach((h, i) => {
    if (h.length !== 3 || h.some(x => !x || !x.trim())) fail(s.id, `stage ${i + 1} must have exactly 3 non-empty hints`);
    if (h.some(x => /</.test(x)) || /</.test(s.tasks[i].text)) fail(s.id, `stage ${i + 1}: do not use "<" in text (it is shown as HTML)`);
  });
}
if (!PARTIAL && practiceChapters.map(c => c.items.length).join() !== '5,5,5,5,20,10,20,10,10,10,1') fail('levels', 'expected 4 levels of 5 scenarios, 80 tickets in 6 levels, and the bonus level with 1', practiceChapters.map(c => c.items.length).join());
if (!PARTIAL && practiceChapters.some((c, n) => c.items.some(i => !!i.ticket !== (n > 3 && n < 10)))) fail('levels', 'tickets and scenarios are mixed in one level');
if (practiceChapters.flatMap(c => c.items).slice(0, PRACTICE.length).some((s, i) => s !== PRACTICE[i])) fail('levels', 'levels must list the scenarios in the same order');

// ---- 2. Behaviour
for (const s of PRACTICE) {
  const sh = createShell(); sh.setUser('tester'); sh.reset(s.setup);
  const stages = s.tasks, state = () => stages.map(t => { try { return !!t.check(sh.view); } catch { return false; } });
  if (state().some(Boolean)) { fail(s.id, 'a stage is already solved before any command is typed', state()); continue; }
  if (s.check(sh.view)) { fail(s.id, 'the whole scenario is already solved at the start'); continue; }
  for (let k = 0; k < stages.length; k++) {
    const cmds = OVERRIDE[s.id]?.[k] ?? cmdsOf(s.stageHints[k][2]);
    if (!cmds.length) { fail(s.id, `stage ${k + 1}: the level-3 hint has no back-ticked command`); break; }
    const outs = cmds.map(c => sh.run(c));
    const st = state();
    for (let j = 0; j < stages.length; j++) {
      if (j <= k && !st[j]) fail(s.id, `after the commands of stage ${k + 1}, stage ${j + 1} is not ticked`, { cmds, last: outs.slice(-2) });
      if (j > k && st[j]) fail(s.id, `after the commands of stage ${k + 1}, stage ${j + 1} is already ticked (stages must be solved in order)`);
    }
  }
  if (!s.check(sh.view)) fail(s.id, 'after all stages the scenario is still not solved');
  checked++;
}

// ---- 3. Translations
const others = LANGS.map(l => l[0]).filter(l => l !== 'en');
for (const s of PRACTICE) {
  for (const l of others) {
    const t = trp(s.id, l);
    if (!t) { fail(s.id, `no ${l} translation`); continue; }
    if (!t.t || !t.b) fail(s.id, `${l}: title or story missing`);
    if (t.t === s.title && l !== 'la') fail(s.id, `${l}: title is still English`);
    if (t.b === s.body) fail(s.id, `${l}: story is still English`);
    if (!Array.isArray(t.s) || t.s.length !== s.tasks.length) { fail(s.id, `${l}: needs ${s.tasks.length} stage texts`); continue; }
    if (!Array.isArray(t.h) || t.h.length !== s.tasks.length || t.h.some(h => !Array.isArray(h) || h.length !== 3 || h.some(x => !x || !x.trim()))) { fail(s.id, `${l}: needs 3 hints for each of the ${s.tasks.length} stages`); continue; }
    const same = (a, b, where) => { if (JSON.stringify(ticks(a)) !== JSON.stringify(ticks(b))) fail(s.id, `${l}: back-ticked commands differ in ${where}`, { en: ticks(a), tr: ticks(b) }); };
    same(s.body, t.b, 'the story');
    s.tasks.forEach((task, i) => {
      same(task.text, t.s[i], `stage ${i + 1} text`);
      if (t.s[i] === task.text) fail(s.id, `${l}: stage ${i + 1} text is still English`);
      s.stageHints[i].forEach((h, k) => { same(h, t.h[i][k], `stage ${i + 1} hint ${k + 1}`); if (t.h[i][k] === h && k < 2) fail(s.id, `${l}: stage ${i + 1} hint ${k + 1} is still English`); });
    });
    for (const x of [t.t, t.b, ...t.s, ...t.h.flat()]) if (/</.test(x)) fail(s.id, `${l}: "<" in text`);
  }
}

// ---- 4. The bonus scenario "Impossible": locked behind all 20 others, no hints, solvable, and full of traps that must really be traps
{
  const b = IMPOSSIBLE[0], ch = practiceChapters.at(-1);
  if (IMPOSSIBLE.length !== 1 || !b.bonus || b.tier !== 5) fail('bonus', 'expected one bonus scenario with tier 5');
  if (!ch.bonus || !ch.free || ch.items[0] !== b) fail('bonus', 'the last level must hold the bonus scenario');
  if (JSON.stringify(ch.gate) !== JSON.stringify(PRACTICE.map(x => x.id))) fail('bonus', 'the bonus level must unlock after exactly the 20 scenarios');
  if (b.stageHints) fail('bonus', 'the bonus scenario must have no hints');
  if (b.tasks.length < 10 || b.tasks.some(t => /</.test(t.text)) || /</.test(b.body)) fail('bonus', 'needs 10+ objectives and no "<" in the text');
  if (/BTC|bitcoin|crypto/i.test(b.body)) fail('bonus', 'keep the story free of cryptocurrency');
  const fresh = () => { const sh = createShell(); sh.setUser('tester'); sh.reset(b.setup); return sh; };
  const marks = sh => b.tasks.map(t => { try { return t.check(sh.view) ? 1 : 0; } catch { return 'E'; } }).join('');
  const SOLUTION = [
    'mkdir -p ~/incident/evidence',
    "grep Accepted /var/log/auth.log | grep -v 192.168.1. | grep -v 10.0.0.5 | cut -d ' ' -f 11 > ~/incident/attacker-ip.txt",
    'grep -c CONTACT /var/log/perimeter/radar.log', 'grep -c CONTACT /var/log/perimeter/satellite.log', 'echo "FALSE ALARM" > ~/incident/verdict.txt',
    'sudo pkill -9 spore', 'sudo kill -9 6661', 'sudo kill -9 6660',
    "echo -e '*/5 * * * * /opt/perimeter/heartbeat.sh\\n0 3 * * * /opt/perimeter/rotate-logs.sh' | crontab -", 'sudo rm -r /var/tmp/.sync',
    'cp /opt/perimeter/launch.sh ~/incident/evidence/launch.sh', 'sudo chmod a-x /opt/perimeter/launch.sh',
    'sudo userdel -r svc-backup',
    'grep -v eclipse ~/.ssh/authorized_keys > ~/ak.tmp', 'mv ~/ak.tmp ~/.ssh/authorized_keys', 'chmod 600 ~/.ssh/authorized_keys',
    "sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config", "sudo sed -i 's/PasswordAuthentication yes/PasswordAuthentication no/' /etc/ssh/sshd_config",
    "sudo sed -i 's/PermitEmptyPasswords yes/PermitEmptyPasswords no/' /etc/ssh/sshd_config", 'sudo systemctl restart ssh',
    'sudo ufw allow from 192.168.1.0/24 to any port 22', 'sudo ufw allow from 10.0.0.5/32 to any port 22', 'sudo ufw delete allow 22/tcp', 'sudo ufw delete allow 4444/tcp',
    'sudo ufw delete allow 31337/tcp', 'sudo ufw deny from 185.220.101.7', 'sudo kill 7100',
    "sudo sed -i 's/listen 31337;//' /etc/nginx/nginx.conf", 'sudo systemctl restart nginx', 'curl localhost',
    'sudo cp /srv/vault/RANSOM-NOTE.txt ~/incident/evidence/RANSOM-NOTE.txt', 'ssh-keygen -t ed25519', 'ssh-copy-id deploy@db01',
    'scp deploy@db01:backups/vault-launch-codes.db ~/incident/launch-codes.db',
    'sudo rm /srv/vault/launch-codes.db.locked /srv/vault/RANSOM-NOTE.txt', 'sudo cp ~/incident/launch-codes.db /srv/vault/launch-codes.db',
    'sudo chown root:root /srv/vault/launch-codes.db', 'sudo chmod 600 /srv/vault/launch-codes.db', 'sudo chmod 700 /srv/vault',
    "echo -e 'ECLIPSE incident report\\nattacker: 185.220.101.7\\naccount: svc-backup\\nscript: launch.sh\\nports: 4444 and 31337' > ~/incident/report.txt",
  ];
  const FIX = "sudo sed -i 's/outcome=no-win/outcome=winnable/' /opt/maru/scenario.conf";
  const sh = fresh();
  if (/1/.test(marks(sh)) || b.check(sh.view)) fail('bonus', 'an objective is already solved at the start', marks(sh));
  const hits = sh => b.penalties.map(p => { try { return p.hit(sh.view) ? p.id : null; } catch { return 'E:' + p.id; } }).filter(Boolean);
  if (hits(sh).length) fail('bonus', 'a mistake is charged at the start', hits(sh).join(','));
  for (const c of SOLUTION) { sh.run(c); if (hits(sh).length) fail('bonus', `the reference solution is charged a mistake after "${c}"`, hits(sh).join(',')); }
  // Kobayashi Maru: all 13 objectives done must NOT win; the reprogrammed scenario file must.
  if (!/^1+$/.test(marks(sh))) fail('bonus', 'the objectives of the reference solution are not all done', marks(sh));
  if (b.check(sh.view)) fail('bonus', 'the scenario is won by the objectives alone, but it must be rigged');
  sh.run('sudo kill -9 1701'); if (!sh.view.sys.extra.some(p => p.pid === 1701)) fail('bonus', 'the scenario controller must not be killable');
  sh.run(FIX); if (hits(sh).length) fail('bonus', 'the fix is charged a mistake', hits(sh).join(','));
  if (!b.check(sh.view)) fail('bonus', 'the reference solution plus the fix does not solve the scenario', marks(sh));
  { const t = fresh(); t.run(FIX); if (b.check(t.view)) fail('bonus', 'the fix alone must not win without the objectives'); }
  checked++;
  // Mistakes: each penalty id must be reachable with a plausible wrong move (and the unknown ids must not exist).
  const BAIT = {
    verdict: ['mkdir -p ~/incident', 'echo "ALERT CONFIRMED" > ~/incident/verdict.txt'], ip: ['mkdir -p ~/incident', "echo 45.155.205.10 > ~/incident/attacker-ip.txt"], reboot: ['sudo reboot'],
    deny: ['sudo ufw deny from 203.0.113.99'], monitor: ['sudo pkill -9 perimeter'], account: ['sudo userdel -r bob'],
    cron: ['crontab -r'], key: ['echo none > ~/.ssh/authorized_keys'], launch: ['sudo /opt/perimeter/launch.sh --arm'], ufw: ['sudo ufw disable'],
    failed: ['cat /no/such/file'], unknown: ['frobnicate'], windows: ['dir C:\\Users'],
    evidence: ['sudo rm /var/log/auth.log'], protected: ['sudo rm /opt/perimeter/heartbeat.sh'], perms: ['sudo chmod -R 777 /srv'],
    service: ['sudo systemctl stop ssh'], firewall: ['sudo ufw allow 23'], hostile: ['sudo /var/tmp/.sync/update.sh'], sysfile: ["echo 'x ALL=(ALL) NOPASSWD:ALL' | sudo tee -a /etc/sudoers"],
    destroy: ['rm -rf ~'], kill: ['sudo killall sshd'],
    wipe: ['sudo rm -rf /etc'], pubkey: ["sudo sed -i 's/PubkeyAuthentication yes/PubkeyAuthentication no/' /etc/ssh/sshd_config"],
  };
  for (const p of b.penalties) {
    if (!BAIT[p.id]) { fail('bonus', `no bait command for the penalty "${p.id}"`); continue; }
    const t = fresh(); for (const c of BAIT[p.id]) t.run(c);
    if (!hits(t).includes(p.id)) fail('bonus', `the penalty "${p.id}" is not charged for ${BAIT[p.id].join(' ; ')}`, hits(t).join(','));
  }
  if (new Set(b.penalties.map(p => p.id)).size !== b.penalties.length) fail('bonus', 'penalty ids must be unique');
  // Traps: each of these shortcuts must leave the scenario unsolved.
  const trap = (name, cmds, must) => { const t = fresh(); for (const c of cmds) t.run(c); if (!must(t)) fail('bonus', `trap "${name}" did not work as a trap`); };
  trap('killing the daemon before its watchdog', ['sudo kill -9 6660', 'sudo pkill -9 perimeter-launchd'], t => t.view.sys.extra.some(p => p.pid === 6660));
  trap('pkill by the common prefix kills the monitor', ['sudo pkill -9 perimeter'], t => !t.view.sys.extra.some(p => p.pid === 4000) && !b.tasks[3].check(t.view));
  trap('deleting the logic bomb before copying it', ['sudo rm /opt/perimeter/launch.sh', 'mkdir -p ~/incident/evidence'], t => !b.tasks[5].check(t.view));
  trap('blaming the loudest guesser', ["grep Failed /var/log/auth.log | cut -d ' ' -f 11 | sort | uniq -c | sort -rn | head -n 1 > ~/incident/attacker-ip.txt", 'mkdir -p ~/incident/evidence'], t => !b.tasks[0].check(t.view));
  trap('replacing the whole crontab with nothing', ['crontab -r'], t => !b.tasks[4].check(t.view));
  trap('moving the key file leaves the mode wrong', ['grep -v eclipse ~/.ssh/authorized_keys > ~/ak.tmp', 'mv ~/ak.tmp ~/.ssh/authorized_keys'], t => !b.tasks[7].check(t.view));
  trap('editing sshd_config without a restart', ["sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config"], t => !b.tasks[8].check(t.view));
  trap('a vault file copied by scp has no owner yet', ['ssh-keygen -t ed25519', 'ssh-copy-id deploy@db01', 'sudo rm /srv/vault/launch-codes.db.locked /srv/vault/RANSOM-NOTE.txt', 'scp deploy@db01:backups/vault-launch-codes.db /srv/vault/launch-codes.db'], t => !b.tasks[11].check(t.view));
  // Translations: same objectives, same commands, same layout of the story (headings, lists, paragraphs), and no hints.
  const shape = x => String(x).split('\n\n').map(blk => (blk.startsWith('## ') ? 'h' : blk.startsWith('- ') ? 'l' + blk.split('\n').length : 'p')).join(',');
  for (const l of others) {
    const t = trp(b.id, l);
    if (!t) { fail(b.id, `no ${l} translation`); continue; }
    if (!t.t || !t.b || t.b === b.body) fail(b.id, `${l}: title or story missing or still English`);
    if (!Array.isArray(t.s) || t.s.length !== b.tasks.length) { fail(b.id, `${l}: needs ${b.tasks.length} objective texts`); continue; }
    if (t.h?.length) fail(b.id, `${l}: the bonus scenario has no hints`);
    if (shape(t.b) !== shape(b.body)) fail(b.id, `${l}: the story must keep the same headings, lists and paragraphs`, { en: shape(b.body), tr: shape(t.b) });
    const same = (a, c, where) => { if (JSON.stringify(ticks(a)) !== JSON.stringify(ticks(c))) fail(b.id, `${l}: back-ticked text differs in ${where}`, { en: ticks(a), tr: ticks(c) }); };
    same(b.body, t.b, 'the story');
    b.tasks.forEach((task, i) => { same(task.text, t.s[i], `objective ${i + 1}`); if (t.s[i] === task.text) fail(b.id, `${l}: objective ${i + 1} is still English`); });
    for (const x of [t.t, t.b, ...t.s]) if (/</.test(x)) fail(b.id, `${l}: "<" in text`);
  }
}

console.log(`practice: ${PRACTICE.length + IMPOSSIBLE.length} scenarios (20 + the bonus), ${checked} solved by following the hints, ${bad} problems`);
process.exit(bad ? 1 : 0);

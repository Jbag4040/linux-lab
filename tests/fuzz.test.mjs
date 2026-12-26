/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Throws a large number of odd, malformed and destructive commands at the simulated shell and checks that none
// of them ever throws an exception or hangs. A crash here is a crash in a learner's browser tab.
import { createShell } from '../js/shell.js';
import { chapters } from '../js/chapters.js';

const items = chapters.flatMap(c => c.items);
const names = 'ls cd pwd cat echo touch mkdir rm rmdir cp mv grep head tail wc sort uniq cut sed find chmod chown chgrp id whoami groups sudo useradd usermod groupadd userdel passwd ps top kill pkill pgrep df du free uptime systemctl journalctl crontab ping ip dig nslookup host ss netstat ufw curl nc traceroute ssh scp ssh-keygen ssh-copy-id apt apt-get dpkg netplan hostname clear history man help which date env export test bash sh basename dirname'.split(' ');
const argsets = [[], ['-'], ['--'], ['-x'], ['/'], ['..'], ['nonexistent'], ['/etc/passwd'], ['*'], ['-rf', '/'], ['a', 'b', 'c'], ['""'], ["'"], ['$x'], ['-n', '-5'], ['--help'], ['1>'], ['|'], ['>'], ['<'], ['2>&1'], ['$(echo)'], ['${'], ['\\'], ['%'], ['-9', '-1'], ['@'], ['user@'], [':'], ['a:b'], ['add'], ['delete'], ['deny'], ['status', 'numbered']];
const extra = [
  'echo hi |', '| grep x', 'echo $(', 'echo `', 'if', 'if true; then', 'for', 'for x in; do; done', 'while true; do echo; done',
  'f() {', 'f() { f; }; f', 'x=$((1/0))', 'echo $((', 'exit 300', 'cd ~/../../../..', 'cat < ', 'echo > ', 'echo ${', 'echo ${HOME',
  'mv / /x', 'cp -r / /x', 'cp -r ~ ~/x', 'mkdir d; mv d d/e', 'mkdir d; cp -r d d/e', 'sudo mv / /x',
  '"unterminated', "'unterminated", 'a=1 b=2', 'export =1', 'read x <', 'sed', 'sed -i', 'sed s/(/x/',
  'grep "("', 'grep "["', 'kill -9 $$', 'crontab -r', 'ssh x@y@z', 'scp a b c', 'chown a:b:c x', 'chmod u+ x',
];

let n = 0; const crash = [];
function t(s, line) {
  n++;
  try { const r = s.run(line); if (r !== undefined && typeof r !== 'string') crash.push([line, 'non-string result: ' + typeof r]); }
  catch (e) { crash.push([line, e.message.slice(0, 120)]); }
  try { s.view.disk; } catch (e) { crash.push([line, 'view broken after: ' + e.message]); }
}

for (const it of [{}, ...items.filter(i => i.setup)]) {
  const s = createShell(); s.setUser('tester'); s.reset(it.setup);
  for (const c of names) for (const a of argsets) { t(s, (c + ' ' + a.join(' ')).trim()); t(s, 'sudo ' + (c + ' ' + a.join(' ')).trim()); }
  for (const e of extra) { const s2 = createShell(); s2.setUser('tester'); s2.reset(it.setup); const st = Date.now(); t(s2, e); if (Date.now() - st > 2000) crash.push([e, `took ${Date.now() - st}ms (possible hang)`]); }
  for (const x of items) {
    try { x.check(s.view); } catch (e) { crash.push(['check ' + x.id, e.message.slice(0, 120)]); }
    if (x.tasks) for (const tk of x.tasks) { try { tk.check(s.view); } catch (e) { crash.push(['task of ' + x.id, e.message.slice(0, 120)]); } }
  }
}

const uniq = new Map();
for (const [line, err] of crash) { const key = line.split(' ')[0] + '|' + err; if (!uniq.has(key)) uniq.set(key, line); }
console.log(`fuzz: ${n} commands run, ${crash.length} crashes (${uniq.size} distinct)`);
for (const [key, line] of uniq) console.log(' ', key, '  <=  ', line);
process.exit(uniq.size ? 1 : 0);

/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// End-of-chapter exams. Each exam is a list of tasks checked live against the terminal state; there are no hints.
// An exam is an item with `exam: true`. Its `setup` gives a fresh lab when it starts. Translations: see i18n-exams.js.
const ran = (v, re) => v.ran(re);
const exam = (id, title, body, tasks) => ({ id, title, body, exam: true, tasks, setup: () => {}, check: v => tasks.every(t => t.check(v)) });

export const exam1 = exam('exam-1', 'Quiz: Basics',
  'This quiz covers everything from the Basics chapter. There are no hints, and you decide which commands to use. Each task below gets a check mark as soon as the terminal matches it. Complete all six tasks to pass.',
  [
    { text: 'Create the folder `~/exam` and put a file `report.txt` in it that contains the word `ready`.', check: v => !!v.read('~/exam/report.txt')?.includes('ready') },
    { text: 'Make `~/exam/report.txt` private, so that only you can read and write it.', check: v => v.node('~/exam/report.txt')?.m === '600' },
    { text: 'Stop the web server and start it again.', check: v => v.sys.svc.nginx && ran(v, /^(sudo\s+)?systemctl\s+stop\s+nginx/) && ran(v, /^(sudo\s+)?systemctl\s+start\s+nginx/) },
    { text: 'Open port 8443 in the firewall.', check: v => v.sys.fw.includes('8443/tcp') },
    { text: 'Look up `example.com` with `nslookup` and test the internet by pinging `8.8.8.8`.', check: v => ran(v, /^nslookup\s+example\.com/) && ran(v, /^ping\s.*8\.8\.8\.8/) },
    { text: 'Find the IP address behind the failed SSH logins in `/var/log/auth.log` and save it in `~/exam/attacker.txt`.', check: v => !!v.read('~/exam/attacker.txt')?.includes('203.0.113.45') },
  ]);

export const exam2 = exam('exam-2', 'Quiz: Files and Text',
  'This quiz covers everything from the Files and Text chapter. There are no hints, and pipes, redirects, and wildcards are all allowed. Each task below gets a check mark as soon as the terminal matches it. Complete all six tasks to pass.',
  [
    { text: 'Copy `~/projects/report.txt` into `~/archive` under the new name `report-final.txt`, and keep the original.', check: v => !!v.node('~/archive/report-final.txt') && !!v.node('~/projects/report.txt') },
    { text: 'Save the number of `ERROR` lines of `~/projects/server.log` in a file called `~/errors.txt`.', check: v => v.read('~/errors.txt')?.trim() === '4' },
    { text: 'Save the most frequent name from `~/projects/names.txt` in `~/top.txt`.', check: v => !!v.read('~/top.txt')?.includes('apple') },
    { text: 'Delete all CSV files from `~/projects`, but keep every other file there.', check: v => !v.node('~/projects/data1.csv') && !v.node('~/projects/data2.csv') && !v.node('~/projects/data3.csv') && !!v.node('~/projects/server.log') && !!v.node('~/projects/names.txt') },
    { text: 'Replace the word `GET` with `READ` inside `~/projects/access.log`, changing the file itself.', check: v => { const t = v.read('~/projects/access.log'); return !!t && t.includes('READ') && !t.includes('GET'); } },
    { text: 'Save the list of all `.log` files under `/var/log` in `~/logs.txt`.', check: v => !!v.read('~/logs.txt')?.includes('/var/log/auth.log') },
  ]);

export const exam3 = exam('exam-3', 'Quiz: Users and Permissions',
  'This quiz covers everything from the Users and Permissions chapter. There are no hints, and you may use sudo wherever it is justified. Each task below gets a check mark as soon as the terminal matches it. Complete all six tasks to pass.',
  [
    { text: 'Create the group `ops` and the user `sam` with a home folder, and add sam to `ops`.', check: v => !!v.acct.users.sam && !!v.acct.groups.ops?.members.includes('sam') && !!v.node('/home/sam') },
    { text: 'Make `~/scripts/backup.sh` executable for its owner and run it.', check: v => (+v.node('~/scripts/backup.sh')?.m[0] & 1) === 1 && ran(v, /^(sudo\s+)?(\.\/|\S*\/)backup\.sh/) },
    { text: 'Set `~/projects/report.txt` so that you can read and write it, its group can only read it, and everyone else has no access.', check: v => v.node('~/projects/report.txt')?.m === '640' },
    { text: 'Give the group `ops` ownership of `/srv/web/index.html`.', check: v => v.node('/srv/web/index.html')?.g === 'ops' },
    { text: 'Read the private file `/etc/shadow` as an administrator.', check: v => ran(v, /^sudo\s+cat\s+\/etc\/shadow/) },
    { text: 'Save the names of all user accounts in `~/users.txt`.', check: v => { const t = v.read('~/users.txt'); return !!t && t.includes('root') && t.includes('sam'); } },
  ]);

export const exam4 = exam('exam-4', 'Quiz: Processes and Resources',
  'This quiz covers everything from the Processes and Resources chapter. There are no hints, and you decide which tools to use. Each task below gets a check mark as soon as the terminal matches it. Complete all six tasks to pass.',
  [
    { text: 'End the process called `sleep-worker`.', check: v => !v.sys.extra.some(p => p.cmd.includes('sleep-worker')) },
    { text: 'Save the number of nginx processes in `~/nginx-count.txt`.', check: v => v.read('~/nginx-count.txt')?.trim() === '2' },
    { text: 'Stop nginx from starting at boot, but leave it running.', check: v => !v.sys.enabled.nginx && v.sys.svc.nginx },
    { text: 'Save the last 2 log lines of the ssh service in `~/ssh-log.txt`.', check: v => { const t = v.read('~/ssh-log.txt'); const l = t ? t.trim().split('\n') : []; return l.length === 2 && l.every(x => x.includes('sshd')); } },
    { text: 'Schedule `/usr/local/bin/backup.sh` to run every day at 03:30 with cron.', check: v => /^30 3 \* \* \* .*backup\.sh/m.test(v.sys.cron) },
    { text: 'Save the size of the folder `/var/log` in `~/log-size.txt`.', check: v => !!v.read('~/log-size.txt')?.includes('/var/log') },
  ]);

export const exam5 = exam('exam-5', 'Quiz: Remote Access and Packages',
  'This quiz covers everything from the Remote Access and Packages chapter. There are no hints, and you decide which tools to use. Each task below gets a check mark as soon as the terminal matches it. Complete all six tasks to pass.',
  [
    { text: 'Create an ed25519 key pair for your account.', check: v => !!v.read('~/.ssh/id_ed25519.pub') && !!v.read('~/.ssh/id_ed25519') },
    { text: 'Install your public key on the server `web01` for the user `deploy`.', check: v => { const p = v.read('~/.ssh/id_ed25519.pub'); return !!p && v.sys.remote.web01.keys.includes(p.trim()); } },
    { text: 'Save the hostname of `web01` into `~/host.txt` by asking the server for it.', check: v => v.read('~/host.txt')?.trim() === 'web01' && v.ran(/^ssh\s/) },
    { text: 'Install the package `nmap`.', check: v => v.sys.apt.installed.includes('nmap') },
    { text: 'Switch off password logins for the SSH server and apply the change.', check: v => /^PasswordAuthentication\s+no/m.test(v.sys.sshdLoaded) && v.sys.svc.ssh },
    { text: 'Copy `~/projects/todo.txt` to the folder `/home/deploy/` on web01.', check: v => v.sys.remote.web01.files['/home/deploy/todo.txt'] === v.read('~/projects/todo.txt') },
  ]);

export const exam6 = exam('exam-6', 'Quiz: Advanced Networking',
  'This quiz covers everything from the Advanced Networking chapter. There are no hints, and you decide which tools to use. Each task below gets a check mark as soon as the terminal matches it. Complete all six tasks to pass.',
  [
    { text: 'Check whether port 5432 on `db01` is open and save the result in `~/db-check.txt`.', check: v => { const t = v.read('~/db-check.txt') ?? ''; return t.includes('db01') && t.includes('5432') && v.ran(/^nc\s/); } },
    { text: 'Save only the IP address of `example.com` in `~/ip.txt`.', check: v => v.read('~/ip.txt')?.trim() === '93.184.216.34' },
    { text: 'Open port 443 for TCP in the firewall.', check: v => v.sys.fw.includes('443/tcp') },
    { text: 'Block Telnet (port 23) in the firewall.', check: v => v.sys.fwDeny.includes('23') },
    { text: 'Make the machine use `1.1.1.1` as its DNS server, permanently.', check: v => /nameserver\s+1\.1\.1\.1/.test(v.read('/etc/resolv.conf') ?? '') && /1\.1\.1\.1/.test(v.read('/etc/netplan/01-net.yaml') ?? '') },
    { text: 'Save only the first line of the HTTP headers of `http://web01` in `~/status.txt`.', check: v => v.read('~/status.txt')?.trim() === 'HTTP/1.1 200 OK' },
  ]);

export const exam7 = exam('exam-7', 'Quiz: Shell Scripting',
  'This quiz covers everything from the Shell Scripting chapter. There are no hints, and you decide how to write each script. Each task below gets a check mark as soon as the terminal matches it. Complete all six tasks to pass.',
  [
    { text: 'Create the executable script `~/sum.sh` that prints the sum of its first two arguments.', check: v => (+(v.node('~/sum.sh')?.m[0] ?? 0) & 1) === 1 && v.exec('~/sum.sh 4 5').out === '9' && v.exec('~/sum.sh 10 32').out === '42' },
    { text: 'Create the executable script `~/countdown.sh` that prints `3`, `2`, `1` and `Go!`, each on its own line.', check: v => (+(v.node('~/countdown.sh')?.m[0] ?? 0) & 1) === 1 && v.exec('~/countdown.sh').out === '3\n2\n1\nGo!' },
    { text: 'Create the executable script `~/exists.sh` that exits with code 0 when the file given as its first argument exists, and with code 1 when it does not.', check: v => (+(v.node('~/exists.sh')?.m[0] ?? 0) & 1) === 1 && v.exec('~/exists.sh ~/readme.txt').st === 0 && v.exec('~/exists.sh ~/zzz.txt').st === 1 },
    { text: 'Create the executable script `~/count.sh` that prints only the number of lines of the file given as its first argument.', check: v => (+(v.node('~/count.sh')?.m[0] ?? 0) & 1) === 1 && v.exec('~/count.sh ~/projects/server.log').out === '12' && v.exec('~/count.sh ~/projects/names.txt').out === '7' },
    { text: 'Create `~/lib.sh` with a function `double` that prints twice its first argument, and let the script call it for `21` so that it prints `42`.', check: v => /double\s*\(\s*\)/.test(v.read('~/lib.sh') ?? '') && v.exec('bash ~/lib.sh').out === '42' },
    { text: 'Schedule your script `~/countdown.sh` with cron to run every Monday at 06:15.', check: v => /^15 6 \* \* 1 \S*countdown\.sh/m.test(v.sys.cron) },
  ]);

// Capstone: a broken server that needs skills from every chapter. The lab is rebuilt when the quiz starts.
export const exam8 = {
  ...exam('exam-8', 'Capstone Quiz: Rescue the Server',
    'This capstone quiz combines everything from all eight chapters. The server is broken in several ways at once, and there are no hints. Each task below gets a check mark as soon as the terminal matches it, and some tasks depend on others, so work out a sensible order. Complete all six tasks to finish the chapter.',
    [
      { text: 'Stop the unknown program that holds port 80.', check: v => !v.sys.extra.some(p => p.pid === 6666) },
      { text: 'Block the stranger `198.51.100.99` in the firewall, but do not block `192.168.1.20`.', check: v => v.sys.deny.includes('198.51.100.99') && !v.sys.deny.includes('192.168.1.20') },
      { text: 'Get the website running: start nginx, make it start at boot, and open port 80 for TCP.', check: v => v.sys.svc.nginx && v.sys.enabled.nginx && v.sys.fw.includes('80/tcp') },
      { text: 'Free disk space so that the disk is below 70% full, but keep `/var/log/auth.log`.', check: v => v.disk < 70 && !!v.node('/var/log/auth.log') },
      { text: 'Make `~/scripts/backup.sh` executable and run it.', check: v => (+(v.node('~/scripts/backup.sh')?.m[0] ?? 0) & 1) === 1 && ran(v, /backup\.sh\s*$/) },
      { text: 'Create the executable script `~/status.sh` that prints `web: up` when nginx is active and `web: down` otherwise.', check: v => { const s = v.read('~/status.sh') ?? ''; return (+(v.node('~/status.sh')?.m[0] ?? 0) & 1) === 1 && /nginx/.test(s) && v.exec('~/status.sh').out === (v.sys.svc.nginx ? 'web: up' : 'web: down') && v.exec('systemctl stop nginx; ~/status.sh').out === 'web: down'; } },
    ]),
  setup: ({ sys, put }) => {
    sys.svc.nginx = false; sys.enabled.nginx = false; sys.fw = ['22/tcp'];
    sys.extra.push({ pid: 6666, user: 'root', cpu: 0.2, mem: 0.3, cmd: 'nc -l 80', port: 80 });
    sys.conns.push({ l: '192.168.1.50:80', p: '198.51.100.99:51022' });
    put('/var/log/app/debug.log', 'debug trace...\n', { sz: 13.1 * 2 ** 30 });
  },
};

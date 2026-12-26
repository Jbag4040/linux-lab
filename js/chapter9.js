/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The three in-depth final scenarios. They come after the Final Exam and mix skills from every chapter.
// Each one has a live checklist of problems (like a quiz) AND three progressive hints (like a lesson).
// Hints are written in `hints`: a nudge, then the tools, then the exact commands.

const x = (v, p) => (+(v.node(p)?.m[0] ?? 0) & 1) === 1;
const src = (v, p) => v.read(p) ?? '';
const ran = (v, re) => v.ran(re);
const root = { o: 'root', g: 'root' };
const scenario = (id, title, body, tasks, hints, setup) => ({ id, title, body, tasks, hints, setup, check: v => tasks.every(t => t.check(v)) });
const hasNote = (v, p) => { const t = src(v, p); return /^Symptom:\s*\S/m.test(t) && /^Cause:\s*\S/m.test(t) && /^Fix:\s*\S/m.test(t); };

const AUTH = [
  'Dec 12 08:00:02 sshd[612]: Server listening on 0.0.0.0 port 22',
  'Dec 12 09:14:31 sshd[801]: Failed password for root from 203.0.113.45 port 52114 ssh2',
  'Dec 12 09:14:35 sshd[801]: Failed password for root from 203.0.113.45 port 52118 ssh2',
  'Dec 12 09:14:39 sshd[801]: Failed password for admin from 203.0.113.45 port 52122 ssh2',
  'Dec 12 09:14:43 sshd[801]: Failed password for root from 203.0.113.45 port 52126 ssh2',
  'Dec 12 09:14:47 sshd[801]: Failed password for root from 203.0.113.45 port 52130 ssh2',
  'Dec 12 10:02:10 sshd[833]: Failed password for admin from 198.51.100.77 port 40211 ssh2',
  'Dec 12 10:02:14 sshd[833]: Failed password for root from 198.51.100.77 port 40215 ssh2',
  'Dec 12 10:02:18 sshd[833]: Failed password for test from 198.51.100.77 port 40219 ssh2',
  'Dec 12 11:30:05 sshd[870]: Failed password for student from 192.168.1.20 port 50301 ssh2',
  'Dec 12 11:30:12 sshd[870]: Accepted password for student from 192.168.1.20 port 50305 ssh2',
].join('\n') + '\n';

export const scenarios9 = [
  scenario('f9-sc-launch', 'Final Scenario 1: Opening Day',
    'The new web server must go live at noon, and a colleague prepared it yesterday but did not finish. When you log in, you find out that the server cannot reach the internet, the website is not running, and the firewall knows only about SSH. The web files can be read by nobody except root, the web master does not have an account yet, and no one watches the site once it is running. You have to repair the network, bring the website up for good, open it for visitors, fix the permissions, create the account, write a small health check, schedule it, and leave a short note for the next administrator. Test after every step, because the order matters and several problems hide behind each other.',
    [
      { text: 'Restore the network so that `ping -c 1 example.com` works. Two things are wrong: the route and the DNS server.', check: v => v.sys.route && /nameserver\s+(192\.168\.1\.1|8\.8\.8\.8|1\.1\.1\.1)/.test(src(v, '/etc/resolv.conf')) && ran(v, /^ping\s.*example\.com/) },
      { text: 'Start nginx and make sure it also starts at boot.', check: v => v.sys.svc.nginx && v.sys.enabled.nginx },
      { text: 'Open TCP ports 80 and 443 in the firewall and keep port 22 open.', check: v => v.sys.fw.includes('80/tcp') && v.sys.fw.includes('443/tcp') && v.sys.fw.includes('22/tcp') },
      { text: 'Make `/srv/web/index.html` readable for everyone and give it to the group `www-data`.', check: v => v.node('/srv/web/index.html')?.m === '644' && v.node('/srv/web/index.html')?.g === 'www-data' },
      { text: 'Create the user `webmaster` with a home folder and add this user to the group `www-data`.', check: v => !!v.acct.users.webmaster && !!v.node('/home/webmaster') && !!v.acct.groups['www-data']?.members.includes('webmaster') },
      { text: 'Write the executable script `~/webcheck.sh`. When nginx is active it prints `OK: web is up` and exits with 0, otherwise it prints `DOWN: web is down` and exits with 1.', check: v => { const a = v.exec('~/webcheck.sh'), b = v.exec('systemctl stop nginx; ~/webcheck.sh'); return x(v, '~/webcheck.sh') && a.out === (v.sys.svc.nginx ? 'OK: web is up' : 'DOWN: web is down') && a.st === (v.sys.svc.nginx ? 0 : 1) && b.out === 'DOWN: web is down' && b.st === 1; } },
      { text: 'Schedule `~/webcheck.sh` with cron every 5 minutes.', check: v => /^\*\/5 \* \* \* \* \S*webcheck\.sh/m.test(v.sys.cron) },
      { text: 'Write `~/handover.txt` with three lines that start with `Symptom:`, `Cause:` and `Fix:`.', check: v => hasNote(v, '~/handover.txt') },
    ],
    [
      'Do not fix anything yet. First test the layers from the bottom up (network, service, firewall, files, people), write down what fails, and then repair one thing at a time with a test after each repair.',
      'Tools for the job: ping, ip route and sudo ip route add, cat and sudo sed -i for the DNS file, systemctl (start and enable), sudo ufw allow, ls -l with sudo chmod and sudo chgrp, sudo useradd with sudo usermod -aG, echo with redirects and chmod +x for the script, a cron file with crontab, and echo for the note.',
      'sudo ip route add default via 192.168.1.1, then sudo sed -i s/10.255.255.1/192.168.1.1/ /etc/resolv.conf, ping -c 1 example.com, sudo systemctl start nginx, sudo systemctl enable nginx, sudo ufw allow 80/tcp, sudo ufw allow 443/tcp, sudo chmod 644 /srv/web/index.html, sudo chgrp www-data /srv/web/index.html, sudo useradd -m webmaster, sudo usermod -aG www-data webmaster. Build the script with echo and >, finish it with chmod +x, put the line */5 * * * * /home/YOU/webcheck.sh in a file, load it with crontab FILE, and write the three note lines with echo (> for the first, >> for the others).',
    ],
    ({ sys, write, put }) => {
      sys.route = false; sys.svc.nginx = false; sys.enabled.nginx = false; sys.fw = ['22/tcp'];
      write('/etc/resolv.conf', 'nameserver 10.255.255.1\n');
      put('/srv/web', null, { m: '755', ...root });
      put('/srv/web/index.html', '<h1>Opening Day</h1>\n', { m: '600', ...root });
    }),

  scenario('f9-sc-breach', 'Final Scenario 2: After Hours',
    'The security team reports that the server behaves strangely after office hours. The processor is busy at night, someone tried hundreds of passwords, and a port that nobody opened is listening. You have to act like an investigator: find out what runs, what listens, who tried to log in, and what is scheduled, and remove the intruder without breaking the backup job or locking out the harmless administrator at 192.168.1.20. Close every door the attacker used, install a tool that blocks repeated attacks, and keep proof of who attacked. Be careful with your deletions, because a wrong command can destroy evidence or the legitimate backup.',
    [
      { text: 'Stop the unknown root program that listens on port 4444. It may ignore a polite request.', check: v => !v.sys.extra.some(p => p.pid === 7777) },
      { text: 'Remove the firewall rule for port 4444 and keep ports 22 and 80 open.', check: v => !v.sys.fw.includes('4444/tcp') && v.sys.fw.includes('22/tcp') && v.sys.fw.includes('80/tcp') },
      { text: 'Block the two addresses with the most failed logins in `/var/log/auth.log`, but not `192.168.1.20`.', check: v => v.sys.deny.includes('203.0.113.45') && v.sys.deny.includes('198.51.100.77') && !v.sys.deny.includes('192.168.1.20') },
      { text: 'Harden SSH: turn off root login and password login in `/etc/ssh/sshd_config`, apply the change, and keep ssh running.', check: v => /^PermitRootLogin\s+no/m.test(v.sys.sshdLoaded) && /^PasswordAuthentication\s+no/m.test(v.sys.sshdLoaded) && v.sys.svc.ssh },
      { text: 'Clean the crontab: remove the malicious entry but keep the line of `/usr/local/bin/backup.sh`.', check: v => !/miner/.test(v.sys.cron) && /backup\.sh/.test(v.sys.cron) },
      { text: 'Delete the hidden malware folder `/tmp/.hidden`.', check: v => !v.node('/tmp/.hidden') },
      { text: 'Install `fail2ban`.', check: v => v.sys.apt.installed.includes('fail2ban') },
      { text: 'Save the two attacking addresses in `~/attackers.txt`, but not the harmless one.', check: v => { const t = src(v, '~/attackers.txt'); return t.includes('203.0.113.45') && t.includes('198.51.100.77') && !t.includes('192.168.1.20'); } },
    ],
    [
      'Investigate before you delete. Ask four questions in this order: what is running, what is listening, who tried to log in, and what is scheduled. Hidden files start with a dot, so look for them on purpose.',
      'Tools for the job: ps aux and sudo ss -tulpn, sudo kill with kill -9, sudo ufw status numbered with sudo ufw delete and sudo ufw deny from, the grep, cut, sort and uniq pipeline on the auth log, sudo sed -i on sshd_config with sudo systemctl restart ssh, crontab -l, echo and crontab FILE for a new cron file, ls -a with rm -r, and sudo apt update with sudo apt install.',
      'ps aux, sudo ss -tulpn, sudo kill -9 7777, sudo ufw delete allow 4444/tcp, grep Failed /var/log/auth.log | cut -d " " -f 10 | sort | uniq -c | sort -rn | head -n 2 > ~/attackers.txt, sudo ufw deny from 203.0.113.45, sudo ufw deny from 198.51.100.77, sudo sed -i on both settings of /etc/ssh/sshd_config and sudo systemctl restart ssh, crontab -l, echo "0 2 * * * /usr/local/bin/backup.sh" > ~/cron.txt, crontab ~/cron.txt, ls -a /tmp, rm -r /tmp/.hidden, sudo apt update, sudo apt install fail2ban.',
    ],
    ({ sys, put }) => {
      put('/var/log/auth.log', AUTH);
      sys.extra.push({ pid: 7777, user: 'root', cpu: 41.0, mem: 3.2, cmd: '/tmp/.hidden/miner --pool x', port: 4444, stubborn: true });
      sys.fw = ['22/tcp', '80/tcp', '4444/tcp'];
      sys.cron = '0 2 * * * /usr/local/bin/backup.sh\n* * * * * /tmp/.hidden/miner.sh\n';
      put('/tmp/.hidden', null, { m: '755', ...root });
      put('/tmp/.hidden/miner.sh', '#!/bin/bash\n/tmp/.hidden/miner --pool x\n', { m: '755', ...root });
    }),

  scenario('f9-sc-pipeline', 'Final Scenario 3: The Failing Pipeline',
    'The nightly pipeline fetches the newest database backup from the server db01 and prepares it for the archive, but it has been failing for days. This morning the server is also slow and nearly out of space. A background program is out of control, a huge log file fills the disk, your shortcut to db01 points to the wrong address, your key is not installed there yet, and the nightly script cannot run at all. Repair the whole chain in a sensible order, prove that it works by running the script yourself, schedule it so that it runs every night at 03:00, and write down what happened. Keep the web server and the harmless monitoring program alive while you work.',
    [
      { text: 'Stop the runaway program `backup-sync` that eats the processor, and keep `sync-monitor` and nginx running.', check: v => !v.sys.extra.some(p => p.pid === 5150) && v.sys.extra.some(p => p.pid === 5160) && v.sys.svc.nginx },
      { text: 'Free disk space so that the disk is below 70% full, and keep `/var/log/auth.log`.', check: v => v.disk < 70 && !!v.node('/var/log/auth.log') },
      { text: 'Create an SSH key and install it for `deploy` on `db01`.', check: v => { const k = (v.read('~/.ssh/id_ed25519.pub') ?? '').trim(); return !!k && v.sys.remote.db01.keys.includes(k); } },
      { text: 'Fix the `HostName` of the short name `db` in `~/.ssh/config`, so that `ssh db hostname` works.', check: v => /^\s*HostName\s+(10\.0\.0\.22|db01)\s*$/m.test(src(v, '~/.ssh/config')) && ran(v, /^ssh\s+db\s/) },
      { text: 'Copy only the newest backup of `/home/deploy/backups` on db01 into `~/archive`.', check: v => v.read('~/archive/db-2026-12-10.sql') === 'dump of 2026-12-10\n' && !v.read('~/archive/db-2026-12-09.sql') && !v.read('~/archive/db-2026-12-08.sql') },
      { text: 'Repair `~/scripts/nightly.sh`: make it executable, fix the typo inside the file, and run it so that it prints the number of files in `~/archive`.', check: v => { const n = Object.keys(v.node('~/archive')?.c ?? {}).length; return x(v, '~/scripts/nightly.sh') && !/DIRR/.test(src(v, '~/scripts/nightly.sh')) && v.exec('~/scripts/nightly.sh').out === `Backups archived: ${n}` && ran(v, /nightly\.sh\s*$/); } },
      { text: 'Schedule `~/scripts/nightly.sh` with cron every night at 03:00.', check: v => /^0 3 \* \* \* \S*nightly\.sh/m.test(v.sys.cron) },
      { text: 'Write `~/pipeline-report.txt` with three lines that start with `Symptom:`, `Cause:` and `Fix:`.', check: v => hasNote(v, '~/pipeline-report.txt') },
    ],
    [
      'Fix the machine before the pipeline: a slow, full server makes every other step unreliable. Then fix the access to db01, then the script, and schedule the job last, because you can only schedule something that already works.',
      'Tools for the job: top or ps aux with kill and kill -9, df -h with du -sh and rm, ssh-keygen with ssh-copy-id, cat of ~/.ssh/config and /etc/hosts with sed -i, ssh db ls and scp db:, ls -l with chmod +x and sed -i for the script, a cron file with crontab, and echo with redirects for the report.',
      'ps aux, kill 5150 (then kill -9 5150), df -h, du -sh /var/log/*, rm /var/log/app/debug.log, ssh-keygen -t ed25519, ssh-copy-id deploy@db01, cat /etc/hosts, sed -i s/10.0.0.99/10.0.0.22/ ~/.ssh/config, ssh db ls /home/deploy/backups, scp db:/home/deploy/backups/db-2026-12-10.sql ~/archive/, chmod +x ~/scripts/nightly.sh, sed -i s/DIRR/DIR/ ~/scripts/nightly.sh, ~/scripts/nightly.sh, then a cron file with 0 3 * * * /home/YOU/scripts/nightly.sh loaded by crontab FILE, and the report with echo.',
    ],
    ({ sys, put, user }) => {
      const h = '/home/' + user;
      sys.extra.push({ pid: 5150, user, cpu: 96.1, mem: 9.8, cmd: '/opt/tools/backup-sync --loop', stubborn: true }, { pid: 5160, user, cpu: 0.4, mem: 1.1, cmd: '/opt/tools/sync-monitor' });
      put('/var/log/auth.log', AUTH);
      put('/var/log/app/debug.log', 'debug trace...\n', { sz: 13.1 * 2 ** 30 });
      put(h + '/.ssh', null, { m: '700' });
      put(h + '/.ssh/config', 'Host db\n  HostName 10.0.0.99\n  User deploy\n');
      put(h + '/scripts/nightly.sh', '#!/bin/bash\n# Nightly job: counts the archived backups\nDIR=~/archive\nCOUNT=$(ls $DIRR | wc -l)\necho "Backups archived: $COUNT"\n', { m: '644' });
    }),
];

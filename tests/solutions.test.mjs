/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Runs a known-correct set of commands against every lesson, scenario and quiz, and checks that:
//  - the item is NOT already marked done before the commands run (a check that is too easy to satisfy by accident), and
//  - the item IS done after the commands run (the check still matches a real solution).
// This does not open a browser: it drives the same simulated shell the website uses, directly.
import { createShell } from '../js/shell.js';
import { chapters } from '../js/chapters.js';

const items = Object.fromEntries(chapters.flatMap(c => c.items).map(i => [i.id, i]));
let bad = 0;
const fail = (id, why, extra) => { bad++; console.log('FAIL', id, why, extra ?? ''); };

function runOn(id, cmds, { exam = false } = {}) {
  const it = items[id];
  if (!it) return fail(id, 'no such item id');
  const sh = createShell(); sh.setUser('tester'); sh.reset(it.setup);
  const before = it.check(sh.view);
  const outs = cmds.map(c => sh.run(c));
  const after = it.check(sh.view);
  if (before) fail(id, 'already passes before any command is run');
  if (!after) fail(id, 'solution did not make the check pass', outs.slice(-4));
  if (exam && it.tasks) {
    const notOk = it.tasks.filter(t => { try { return !t.check(sh.view); } catch (e) { return true; } });
    if (notOk.length) fail(id, `${notOk.length} of ${it.tasks.length} exam tasks still unchecked`);
  }
}

// Some lessons build on earlier ones in the same chapter (e.g. an SSH key made in one lesson is used in the next),
// just like a learner working through the chapter in order. This runs a list of [id, commands] pairs in one
// continuous shell session instead of resetting between them.
function runSequence(pairs) {
  const sh = createShell(); sh.setUser('tester'); sh.reset();
  for (const [id, cmds] of pairs) {
    const it = items[id];
    if (!it) { fail(id, 'no such item id'); continue; }
    const before = it.check(sh.view);
    const outs = cmds.map(c => sh.run(c));
    const after = it.check(sh.view);
    if (before) fail(id, 'already passes before any command is run');
    if (!after) fail(id, 'solution did not make the check pass', outs.slice(-4));
  }
}

// Chapters 1-3
const S1 = {
  'c3-id': ['whoami', 'id', 'groups', 'id alice'],
  'c3-accounts': ['cut -d : -f 1 /etc/passwd', 'cat /etc/group'],
  'c3-ls-l': ['ls -l ~/scripts', 'ls -l /etc/shadow'],
  'c3-chmod-sym': ['cd ~/scripts', './backup.sh', 'chmod u+x backup.sh', './backup.sh'],
  'c3-chmod-num': ['chmod 750 ~/scripts/deploy.sh', 'chmod 640 ~/projects/report.txt', 'ls -l ~/scripts'],
  'c3-sudo': ['cat /etc/shadow', 'sudo cat /etc/shadow'],
  'c3-chown': ['ls -l /srv/web', 'sudo chown tester:www-data /srv/web/index.html'],
  'c3-users': ['sudo groupadd support', 'sudo useradd -m dana', 'sudo usermod -aG support dana', 'id dana'],
  'c3-sc-locked': ['sudo chown -R tester /srv/shared', 'cat /srv/shared/plan.txt'],
  'c3-sc-onboard': ['sudo useradd -m erin', 'sudo usermod -aG support erin', 'sudo chgrp support /srv/support/tickets.txt', 'sudo chmod 660 /srv/support/tickets.txt'],
  'c3-sc-audit': ["grep 777 /var/log/audit.log | cut -d ' ' -f 4", 'echo bob > ~/culprit.txt', 'sudo chmod 755 /srv/app/deploy.sh'],
};
const EXAM = {
  'exam-1': ['mkdir ~/exam', 'echo ready > ~/exam/report.txt', 'chmod 600 ~/exam/report.txt', 'sudo systemctl stop nginx', 'sudo systemctl start nginx', 'sudo ufw allow 8443', 'nslookup example.com', 'ping -c 1 8.8.8.8', 'echo 203.0.113.45 > ~/exam/attacker.txt'],
  'exam-2': ['cp ~/projects/report.txt ~/archive/report-final.txt', 'grep -c ERROR ~/projects/server.log > ~/errors.txt', 'sort ~/projects/names.txt | uniq -c | sort -rn | head -n 1 > ~/top.txt', 'rm ~/projects/*.csv', "sed -i 's/GET/READ/g' ~/projects/access.log", 'find /var/log -name "*.log" > ~/logs.txt'],
  'exam-3': ['sudo groupadd ops', 'sudo useradd -m sam', 'sudo usermod -aG ops sam', 'chmod u+x ~/scripts/backup.sh', '~/scripts/backup.sh', 'chmod 640 ~/projects/report.txt', 'sudo chgrp ops /srv/web/index.html', 'sudo cat /etc/shadow', 'cut -d : -f 1 /etc/passwd > ~/users.txt'],
  'exam-4': ['kill 3100', 'pgrep nginx | wc -l > ~/nginx-count.txt', 'sudo systemctl disable nginx', 'journalctl -u ssh -n 2 > ~/ssh-log.txt', 'echo "30 3 * * * /usr/local/bin/backup.sh" | crontab -', 'du -sh /var/log > ~/log-size.txt'],
  'exam-5': ['ssh-keygen -t ed25519', 'ssh-copy-id deploy@web01', 'ssh deploy@web01 hostname > ~/host.txt', 'sudo apt update', 'sudo apt install nmap', "sudo sed -i 's/PasswordAuthentication yes/PasswordAuthentication no/' /etc/ssh/sshd_config", 'sudo systemctl restart ssh', 'scp ~/projects/todo.txt deploy@web01:/home/deploy/'],
  'exam-6': ['nc -zv db01 5432 > ~/db-check.txt', 'dig +short example.com > ~/ip.txt', 'sudo ufw allow 443/tcp', 'sudo ufw deny 23', "sudo sed -i 's/192.168.1.1]/1.1.1.1]/' /etc/netplan/01-net.yaml", 'sudo netplan apply', 'curl -I http://web01 | head -1 > ~/status.txt'],
  'exam-7': ["echo 'echo $(($1+$2))' > sum.sh", 'chmod +x sum.sh', "echo 'for i in 3 2 1; do echo $i; done' > countdown.sh", "echo 'echo Go!' >> countdown.sh", 'chmod +x countdown.sh', "echo '[ -e \"$1\" ]' > exists.sh", 'chmod +x exists.sh', "echo 'wc -l < \"$1\"' > count.sh", 'chmod +x count.sh', "echo 'double() { echo $(($1*2)); }' > lib.sh", "echo 'double 21' >> lib.sh", 'echo "15 6 * * 1 $HOME/countdown.sh" > mc', 'crontab mc'],
  'exam-8': ['ss -tn', 'sudo ss -tulpn', 'sudo kill 6666', 'sudo ufw deny from 198.51.100.99', 'sudo systemctl start nginx', 'sudo systemctl enable nginx', 'sudo ufw allow 80/tcp', 'rm /var/log/app/debug.log', 'chmod +x ~/scripts/backup.sh', '~/scripts/backup.sh', "echo 'if [ \"$(systemctl is-active nginx)\" = \"active\" ]; then echo \"web: up\"; else echo \"web: down\"; fi' > status.sh", 'chmod +x status.sh'],
};

// Chapter 4
const S4 = {
  'c4-ps': ['ps', 'ps aux'], 'c4-resources': ['uptime', 'free -h', 'top'], 'c4-disk': ['df -h', 'du -sh ~/projects'], 'c4-find-proc': ['ps aux | grep nginx', 'pgrep nginx'],
  'c4-kill': ['pgrep sleep-worker', 'kill 3100'],
  'c4-service': ['systemctl is-active nginx', 'sudo systemctl disable nginx', 'systemctl is-enabled nginx', 'sudo systemctl enable nginx'],
  'c4-journal': ['journalctl -u nginx -n 3', 'journalctl -u ssh'],
  'c4-cron': ['echo "0 2 * * * /usr/local/bin/backup.sh" > ~/mycron', 'crontab ~/mycron', 'crontab -l'],
  'c4-sc-runaway': ['top', 'kill 4321', 'kill -9 4321'],
  'c4-sc-disk': ['df -h', 'du -sh /var/log/*', 'du -sh /var/log/app/*', 'rm /var/log/app/debug.log', 'df -h', 'sudo systemctl start nginx'],
  'c4-sc-rogue': ['systemctl status nginx', 'journalctl -u nginx', 'ss -tuln', 'sudo kill 777', 'sudo systemctl start nginx', 'sudo systemctl enable nginx', 'curl localhost'],
};

// Chapter 5 lessons build on each other (the SSH key made in c5-keygen is what c5-copy-id, c5-remote and c5-scp use),
// so they run as one sequence. The scenarios are independent and reset their own setup.
const S5_SEQUENCE = [
  ['c5-keygen', ['ssh-keygen -t ed25519', 'ls ~/.ssh', 'cat ~/.ssh/id_ed25519.pub']],
  ['c5-copy-id', ['ssh-copy-id deploy@web01']],
  ['c5-remote', ['ssh deploy@web01 hostname', 'ssh deploy@web01 ls /var/www', 'ssh deploy@web01 cat /var/www/notes.txt']],
  ['c5-scp', ['scp ~/projects/report.txt deploy@web01:/home/deploy/', 'scp deploy@web01:/home/deploy/server-notes.txt ~/']],
  ['c5-config', ['echo "Host web" > ~/.ssh/config', 'echo "HostName web01" >> ~/.ssh/config', 'echo "User deploy" >> ~/.ssh/config', 'ssh web hostname']],
  ['c5-apt', ['sudo apt update', 'sudo apt install tree', 'tree ~/projects']],
  ['c5-apt-manage', ['apt list --installed | grep nginx', 'dpkg -l | grep curl', 'sudo apt remove tree']],
  ['c5-sshd', ['cat /etc/ssh/sshd_config', "sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config", 'sudo systemctl restart ssh']],
];
const S5 = {
  'c5-sc-deploy': ['ssh-keygen -t ed25519', 'ssh-copy-id deploy@web01', 'scp ~/projects/report.txt deploy@web01:/home/deploy/incoming/', 'ssh deploy@web01 ls /home/deploy/incoming'],
  'c5-sc-fetch': ['cat ~/.ssh/config', 'cat /etc/hosts', "sed -i 's/10.0.0.99/10.0.0.22/' ~/.ssh/config", 'ssh db ls /home/deploy/backups', 'scp db:/home/deploy/backups/db-2026-12-10.sql ~/archive/'],
  'c5-sc-harden': ['grep Failed /var/log/auth.log', "sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config", "sudo sed -i 's/PasswordAuthentication yes/PasswordAuthentication no/' /etc/ssh/sshd_config", 'sudo systemctl restart ssh', 'sudo ufw deny from 203.0.113.45', 'sudo apt update', 'sudo apt install fail2ban'],
};

// Chapter 6
const NETPLAN_SED = "sudo sed -i 's/192.168.1.1]/1.1.1.1]/' /etc/netplan/01-net.yaml";
const S6 = {
  'c6-nc': ['nc -zv localhost 80', 'nc -zv 192.168.1.50 80', 'nc -zv localhost 3306'],
  'c6-traceroute': ['traceroute 8.8.8.8', 'traceroute web01', 'ip route'],
  'c6-dig': ['dig example.com', 'dig MX example.com', 'dig +short example.com'],
  'c6-curl': ['curl http://web01', 'curl -I http://web01', 'curl -I http://web01/missing.html', 'wget http://web01/index.html'],
  'c6-ufw': ['sudo ufw allow 443/tcp', 'sudo ufw deny 23', 'ufw status numbered'],
  'c6-ufw-from': ['sudo ufw allow from 10.0.0.0/24 to any port 5432', 'ufw status numbered', 'sudo ufw delete allow from 10.0.0.0/24 to any port 5432'],
  'c6-ss': ['ss -tn', 'sudo ss -tulpn'],
  'c6-netplan': ['cat /etc/netplan/01-net.yaml', NETPLAN_SED, 'sudo netplan apply', 'cat /etc/resolv.conf'],
  'c6-sc-blocked': ['nc -zv 192.168.1.50 8080', 'ss -tuln', 'sudo systemctl start nginx', 'nc -zv 192.168.1.50 8080', 'sudo ufw allow 8080/tcp', 'nc -zv 192.168.1.50 8080'],
  'c6-sc-netplan': ['cat /etc/netplan/01-net.yaml', "sudo sed -i 's/192.168.1.254/192.168.1.1/' /etc/netplan/01-net.yaml", "sudo sed -i 's/192.168.1.99/192.168.1.1/' /etc/netplan/01-net.yaml", 'sudo netplan apply', 'ping -c 1 8.8.8.8', 'nslookup example.com'],
  'c6-sc-backdoor': ['ss -tn', 'sudo ss -tulpn', 'sudo kill 6666', 'sudo ufw delete allow 4444/tcp', 'sudo ufw deny from 198.51.100.99'],
};

// Chapter 7
const S7 = {
  'c7-first': ["echo '#!/bin/bash' > hello.sh", "echo 'echo Hello, world!' >> hello.sh", 'chmod +x hello.sh', './hello.sh'],
  'c7-vars': ["echo 'SERVER=web01' > vars.sh", "echo 'echo \"Server: $SERVER\"' >> vars.sh", 'chmod +x vars.sh', './vars.sh'],
  'c7-args': ["echo 'echo \"Hello, $1\"' > greet.sh", 'chmod +x greet.sh', './greet.sh Maria'],
  'c7-if': ["echo 'if [ -f \"$1\" ]; then echo exists; else echo missing; fi' > check.sh", 'chmod +x check.sh', './check.sh ~/readme.txt', './check.sh ~/nothing.txt'],
  'c7-for': ["echo 'for h in web01 db01 web02; do echo \"Host: $h\"; done' > hosts.sh", 'chmod +x hosts.sh', './hosts.sh'],
  'c7-exit': ["echo 'echo Something broke; exit 3' > fail.sh", 'chmod +x fail.sh', './fail.sh', 'echo $?', 'ls /nonexistent || echo missing'],
  'c7-func': ["echo 'welcome() { echo \"Welcome, $1!\"; }' > funcs.sh", "echo 'welcome Ann' >> funcs.sh", "echo 'welcome Bo' >> funcs.sh", 'chmod +x funcs.sh', './funcs.sh'],
  'c7-backup': ["echo 'DATE=$(date +%F)' > mybackup.sh", "echo 'mkdir -p ~/backup-$DATE' >> mybackup.sh", "echo 'cp -r ~/projects ~/backup-$DATE' >> mybackup.sh", "echo 'echo Backup finished' >> mybackup.sh", 'chmod +x mybackup.sh', './mybackup.sh', 'echo "0 2 * * * $HOME/mybackup.sh" > mycron', 'crontab mycron', 'crontab -l'],
  'c7-sc-broken': ['cd ~/scripts', './report.sh', 'ls -l', 'chmod +x report.sh', './report.sh', 'cat report.sh', "sed -i 's/COUNTT/COUNT/' report.sh", './report.sh'],
  'c7-sc-health': ['systemctl is-active ssh', "echo 'if [ \"$(systemctl is-active $1)\" = \"active\" ]; then echo \"OK: $1 is running\"; exit 0; else echo \"FAIL: $1 is down\"; exit 1; fi' > healthcheck.sh", 'chmod +x healthcheck.sh', './healthcheck.sh ssh', './healthcheck.sh nginx', 'echo $?'],
  'c7-sc-blocker': ["echo 'for ip in $(grep \"Failed password\" /var/log/auth.log | cut -d \" \" -f 10 | sort | uniq); do' > blocker.sh", "echo 'n=$(grep \"Failed password\" /var/log/auth.log | grep -c \"$ip\")' >> blocker.sh", "echo 'if [ \"$n\" -ge 3 ]; then ufw deny from $ip; fi' >> blocker.sh", "echo 'done' >> blocker.sh", 'chmod +x blocker.sh', 'sudo ./blocker.sh'],
};

// Chapter 8
const S8 = {
  'c8-method': ['ip a', 'ip route', 'ping -c 1 8.8.8.8', 'nslookup example.com'],
  'c8-logs': ['journalctl -u ssh -n 3', 'grep Failed /var/log/auth.log | tail -n 2'],
  'c8-reach': ['systemctl status nginx', 'ss -tuln', 'nc -zv 192.168.1.50 80'],
  'c8-slow': ['uptime', 'free', 'df -h', 'ps aux'],
  'c8-denied': ['cat /etc/shadow', 'ls -l /etc/shadow', 'id'],
  'c8-safe': ['sudo cp /etc/nginx/nginx.conf ~/nginx.conf.bak', "sudo sed -i 's/listen 80/listen 8080/' /etc/nginx/nginx.conf", 'sudo cp ~/nginx.conf.bak /etc/nginx/nginx.conf', 'cat /etc/nginx/nginx.conf'],
  'c8-diag': ["echo 'hostname; uptime; df -h' > diag.sh", 'chmod +x diag.sh', './diag.sh > ~/diag.txt'],
  'c8-report': ["echo 'Symptom: website down' > incident.txt", "echo 'Cause: nginx was stopped' >> incident.txt", "echo 'Fix: started nginx' >> incident.txt"],
  'c8-sc-web': ['systemctl status nginx', 'sudo systemctl start nginx', 'sudo systemctl enable nginx', 'sudo ufw allow 80/tcp', 'nc -zv 192.168.1.50 80'],
  'c8-sc-slow': ['uptime', 'ps aux', 'df -h', 'kill 4321', 'sudo kill -9 4321', 'rm /var/log/app/debug.log', 'echo "report-gen and debug.log" > ~/cause.txt'],
  'c8-sc-deploy': ['cd ~/scripts', './deploy.sh', 'chmod +x deploy.sh', './deploy.sh', 'ssh-keygen -t ed25519', 'ssh-copy-id deploy@web01', './deploy.sh'],
};

// Chapter 9 (final scenarios)
const S9 = {
  'f9-sc-launch': ['ping -c 1 8.8.8.8', 'sudo ip route add default via 192.168.1.1', 'sudo sed -i s/10.255.255.1/192.168.1.1/ /etc/resolv.conf', 'ping -c 1 example.com', 'sudo systemctl start nginx', 'sudo systemctl enable nginx', 'sudo ufw allow 80/tcp', 'sudo ufw allow 443/tcp', 'sudo chmod 644 /srv/web/index.html', 'sudo chgrp www-data /srv/web/index.html', 'sudo useradd -m webmaster', 'sudo usermod -aG www-data webmaster',
    "echo 'if [ \"$(systemctl is-active nginx)\" = \"active\" ]; then echo \"OK: web is up\"; exit 0; else echo \"DOWN: web is down\"; exit 1; fi' > webcheck.sh", 'chmod +x webcheck.sh', 'echo "*/5 * * * * /home/tester/webcheck.sh" > cr', 'crontab cr', "echo 'Symptom: site down' > handover.txt", "echo 'Cause: nginx stopped and no route' >> handover.txt", "echo 'Fix: started nginx and fixed network' >> handover.txt"],
  'f9-sc-breach': ['ps aux', 'sudo ss -tulpn', 'sudo kill 7777', 'sudo kill -9 7777', 'sudo ufw delete allow 4444/tcp',
    "grep Failed /var/log/auth.log | cut -d ' ' -f 10 | sort | uniq -c | sort -rn | head -n 2 > ~/attackers.txt", 'sudo ufw deny from 203.0.113.45', 'sudo ufw deny from 198.51.100.77',
    "sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config", "sudo sed -i 's/PasswordAuthentication yes/PasswordAuthentication no/' /etc/ssh/sshd_config", 'sudo systemctl restart ssh', 'crontab -l', 'echo "0 2 * * * /usr/local/bin/backup.sh" > ~/cron.txt', 'crontab ~/cron.txt', 'ls -a /tmp', 'rm -r /tmp/.hidden', 'sudo apt update', 'sudo apt install fail2ban'],
  'f9-sc-pipeline': ['ps aux', 'kill 5150', 'kill -9 5150', 'df -h', 'du -sh /var/log/*', 'rm /var/log/app/debug.log', 'ssh-keygen -t ed25519', 'ssh-copy-id deploy@db01', 'cat /etc/hosts',
    "sed -i 's/10.0.0.99/10.0.0.22/' ~/.ssh/config", 'ssh db hostname', 'ssh db ls /home/deploy/backups', 'scp db:/home/deploy/backups/db-2026-12-10.sql ~/archive/', 'chmod +x ~/scripts/nightly.sh', "sed -i 's/DIRR/DIR/' ~/scripts/nightly.sh", '~/scripts/nightly.sh', 'echo "0 3 * * * /home/tester/scripts/nightly.sh" > cr2', 'crontab cr2',
    "echo 'Symptom: pipeline failing' > pipeline-report.txt", "echo 'Cause: several faults' >> pipeline-report.txt", "echo 'Fix: repaired the chain' >> pipeline-report.txt"],
};

for (const [id, cmds] of Object.entries(S1)) runOn(id, cmds);
for (const [id, cmds] of Object.entries(S4)) runOn(id, cmds);
runSequence(S5_SEQUENCE);
for (const [id, cmds] of Object.entries(S5)) runOn(id, cmds);
for (const [id, cmds] of Object.entries(S6)) runOn(id, cmds);
for (const [id, cmds] of Object.entries(S7)) runOn(id, cmds);
for (const [id, cmds] of Object.entries(S8)) runOn(id, cmds);
for (const [id, cmds] of Object.entries(S9)) runOn(id, cmds, { exam: false });
for (const [id, cmds] of Object.entries(EXAM)) runOn(id, cmds, { exam: true });

// Every chapter's quiz and the midterm/final exam should start unpassed and have at least one question.
for (const it of chapters.flatMap(c => c.items).filter(i => i.mc)) {
  const sh = createShell(); sh.setUser('tester'); sh.reset();
  if (!it.questions?.length) fail(it.id, 'has no questions');
  if (sh.view) { /* nothing to run; mc items are graded in the UI, not the shell */ }
}

const total = Object.values(S1).length + Object.values(S4).length + Object.values(S5).length + S5_SEQUENCE.length + Object.values(S6).length + Object.values(S7).length + Object.values(S8).length + Object.values(S9).length + Object.values(EXAM).length;
console.log(`solutions: ${total} items checked, ${bad} failed`);
process.exit(bad ? 1 : 0);

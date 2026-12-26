/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter 8: Troubleshooting and Capstone. Lessons teach a method for finding faults; scenarios mix skills from all chapters.
// Text uses `backticks` for code. Translations are added in i18n files by id. The capstone exam lives in exams.js.
const src = (v, p) => v.read(p) ?? '';
const x = (v, p) => (+(v.node(p)?.m[0] ?? 0) & 1) === 1;

export const lessons8 = [
  {
    id: 'c8-method', title: 'Troubleshooting step by step',
    body: 'Troubleshooting is the skill that separates an administrator from someone who only knows commands, and it follows a method instead of guessing. First you define the symptom precisely, for example the website does not load, rather than saying that something is broken. Then you test layer by layer from the bottom up: first your address with `ip a`, then the route with `ip route`, then the internet with `ping 8.8.8.8`, and finally names with `nslookup example.com`. The first test that fails tells you where the problem lives, and everything above it is only a consequence. Change one thing at a time and test again after each change, otherwise you never learn which change fixed the problem. Write down what you try, because after an hour nobody remembers the order of the steps. A calm method is faster than random commands, even when the pressure is high.',
    task: 'Run the four layer tests in this order: <code>ip a</code>, <code>ip route</code>, <code>ping -c 1 8.8.8.8</code>, and <code>nslookup example.com</code>.',
    hint: 'ip a, then ip route, then ping -c 1 8.8.8.8, then nslookup example.com',
    check: v => v.ran(/^ip\s+a(ddr)?\s*$/) && v.ran(/^ip\s+r(oute)?\s*$/) && v.ran(/^ping\s.*8\.8\.8\.8/) && v.ran(/^nslookup\s+example\.com/),
  },
  {
    id: 'c8-logs', title: 'Follow the evidence',
    body: 'Logs are the memory of the server, and they usually tell you what went wrong before you have to guess. The command `journalctl -u NAME` shows the messages of one service, and `-n 5` limits the output to the last five lines. Application and system logs also live in `/var/log`, for example `/var/log/auth.log` for logins. Combine the tools from earlier chapters, such as `grep` to filter the lines you care about and `tail -n 3` to keep only the newest ones. Look at the time of each message, because the cause is usually the first error and not the last. An error that repeats many times is one problem, so count it with `grep -c` before you chase every line. When you find the first error, remember its exact wording, because it is the best clue for the fix.',
    task: 'Show the last 3 lines of the ssh journal with <code>journalctl -u ssh -n 3</code>, then list the newest 2 failed logins with <code>grep Failed /var/log/auth.log | tail -n 2</code>.',
    hint: 'journalctl -u ssh -n 3, then grep Failed /var/log/auth.log | tail -n 2',
    check: v => v.ran(/^journalctl\s+(-u\s+ssh\s+-n\s+3|-n\s+3\s+-u\s+ssh)/) && v.ran(/^grep\s+Failed\s+\/var\/log\/auth\.log\s*\|\s*tail\s+-n\s+2/),
  },
  {
    id: 'c8-reach', title: 'Running, listening, reachable',
    body: 'A service can fail in three different ways, and each way needs a different test. First, is it running, which `systemctl status nginx` answers. Second, is it listening on the port you expect, which `ss -tuln` shows. Third, can a visitor reach it, which you test with `nc -zv 192.168.1.50 80` or with `curl -I http://localhost`. If the service is not running, read its journal, and if it runs but does not listen, check its configuration. If it listens but visitors still fail, think about the firewall. This order saves time because every answer rules out a whole group of causes.',
    task: 'Check all three levels for the web server with <code>systemctl status nginx</code>, <code>ss -tuln</code> and <code>nc -zv 192.168.1.50 80</code>.',
    hint: 'systemctl status nginx, then ss -tuln, then nc -zv 192.168.1.50 80',
    check: v => v.ran(/^systemctl\s+status\s+nginx/) && v.ran(/^(sudo\s+)?ss\s+-\w*l/) && v.ran(/^nc\s+-zv\s+192\.168\.1\.50\s+80/),
  },
  {
    id: 'c8-slow', title: 'When everything is slow',
    body: 'A slow server has one of three bottlenecks, which are the processor, the memory, or the disk, and each has its own command. The command `uptime` shows the load average, where a number above the count of processor cores means that work is waiting. The command `free` shows how much memory is used and how much is available. The command `df -h` shows whether a file system is nearly full, and `du -sh FOLDER` finds what takes the space. The command `ps aux` lists all processes with their share of processor and memory, so a greedy one stands out. Before you stop a process, make sure that you understand what it does, because killing the wrong program can cause more damage than the slowness. If a normal `kill` is ignored, `kill -9` forces the end, but use it as the last step.',
    task: 'Look at all three resources and the process list: run <code>uptime</code>, <code>free</code>, <code>df -h</code> and <code>ps aux</code>.',
    hint: 'uptime, then free, then df -h, then ps aux',
    check: v => v.ran(/^uptime/) && v.ran(/^free/) && v.ran(/^df\s+-h/) && v.ran(/^ps\s+-?aux/),
  },
  {
    id: 'c8-denied', title: 'Permission denied',
    body: 'The message Permission denied is one of the most common you will see, and it always has a concrete reason. Start with who you are, using `id`, which shows your user name and your groups. Then look at the file with `ls -l`, which shows the owner, the group, and the permission letters. Compare the two: the owner uses the first set of letters, members of the group use the second, and everybody else uses the third. To enter a folder you need the execute permission on it, and to read a file you need the read permission. Fix the smallest thing possible, for example `chmod u+x script.sh` for the owner, instead of `chmod 777` for everybody. If a file belongs to root and you only need to read it, use `sudo` for that single command.',
    task: 'Try <code>cat /etc/shadow</code> (it is refused), find out why with <code>ls -l /etc/shadow</code>, and compare the result with your identity from <code>id</code>.',
    hint: 'cat /etc/shadow, then ls -l /etc/shadow, then id',
    check: v => v.ran(/^cat\s+\/etc\/shadow\s*$/) && v.ran(/^ls\s+-l\s+\/etc\/shadow/) && v.ran(/^id\s*$/),
  },
  {
    id: 'c8-safe', title: 'Change safely',
    body: 'Every fix is also a risk, so you should change things in a way that you can undo. Before editing a configuration file, copy it to a backup, for example with `sudo cp /etc/nginx/nginx.conf ~/nginx.conf.bak`. Then make one small edit, such as `sudo sed -i \'s/listen 80/listen 8080/\' /etc/nginx/nginx.conf`, and test. If the result is worse, restore the backup with `sudo cp ~/nginx.conf.bak /etc/nginx/nginx.conf`, and you are back where you started. After restoring, read the file with `cat` to confirm that it is the original. The same idea applies to firewall rules, where you write down every rule that you add so that you can delete it again. A change that you cannot undo should be tested somewhere else first.',
    task: 'Back up <code>/etc/nginx/nginx.conf</code> to <code>~/nginx.conf.bak</code>, change the port with the <code>sed -i</code> command from the explanation, and then restore the original from your backup.',
    hint: "sudo cp /etc/nginx/nginx.conf ~/nginx.conf.bak, then sudo sed -i 's/listen 80/listen 8080/' /etc/nginx/nginx.conf, then sudo cp ~/nginx.conf.bak /etc/nginx/nginx.conf, then cat /etc/nginx/nginx.conf",
    check: v => /listen 80;/.test(src(v, '/etc/nginx/nginx.conf')) && src(v, '/etc/nginx/nginx.conf') === src(v, '~/nginx.conf.bak') && v.ran(/^(sudo\s+)?cp\s+\/etc\/nginx\/nginx\.conf\s+~\/nginx\.conf\.bak/) && v.ran(/^(sudo\s+)?sed\s+-i\s.*nginx\.conf/) && v.ran(/^(sudo\s+)?cp\s+~\/nginx\.conf\.bak\s+\/etc\/nginx\/nginx\.conf/),
  },
  {
    id: 'c8-diag', title: 'Automate your diagnosis',
    body: 'When you check the same things on every incident, a script does it faster and never forgets a step. A diagnostic script is just the commands you would run by hand, one per line or joined with semicolons. For a first check, three facts are useful: `hostname` says which machine you are on, `uptime` shows the load, and `df -h` shows the disk. The script prints to the screen, and you save the result with a redirect, as in `./diag.sh > ~/diag.txt`. A saved report can be attached to a ticket or compared with another day, which makes slow problems visible. Later you can extend the script with more checks, such as `free` and `ss -tuln`. Keep the script small and the output readable, because you will read it under pressure.',
    task: 'Create the executable script <code>~/diag.sh</code> that runs <code>hostname</code>, <code>uptime</code> and <code>df -h</code>, run it, and save its output in <code>~/diag.txt</code>.',
    hint: "echo 'hostname; uptime; df -h' > diag.sh, then chmod +x diag.sh, then ./diag.sh > ~/diag.txt, then cat ~/diag.txt",
    check: v => { const s = src(v, '~/diag.sh'), t = src(v, '~/diag.txt'); return x(v, '~/diag.sh') && /hostname/.test(s) && /uptime/.test(s) && /df/.test(s) && /net-lab/.test(t) && /load average/.test(t) && /Filesystem/.test(t); },
  },
  {
    id: 'c8-report', title: 'Write it down',
    body: 'The last step of every incident is a short written report, because the next person, or you in three months, will need it. A good report answers three questions, which are what the symptom was, what the cause was, and what you did to fix it. You can write it with `echo` and add each line with `>>`, so the file grows line by line. Use plain labels at the start of each line, such as `Symptom:`, `Cause:` and `Fix:`. Keep each answer to one clear sentence with the names of the files, services and addresses involved. Add what you would do to prevent the problem, because that turns a repair into an improvement. Employers value administrators who document their work, so this habit is part of the job.',
    task: 'Write <code>~/incident.txt</code> with three lines that start with <code>Symptom:</code>, <code>Cause:</code> and <code>Fix:</code>, using <code>echo</code> and redirects.',
    hint: "echo 'Symptom: website down' > incident.txt, then echo 'Cause: nginx was stopped' >> incident.txt, then echo 'Fix: started nginx' >> incident.txt, then cat incident.txt",
    check: v => { const t = src(v, '~/incident.txt'); return /^Symptom:\s*\S/m.test(t) && /^Cause:\s*\S/m.test(t) && /^Fix:\s*\S/m.test(t); },
  },
];

export const scenarios8 = [
  {
    id: 'c8-sc-web', title: 'Scenario 1: The website is gone after the reboot',
    body: 'After a planned reboot the website does not load anymore, and the customers are already writing emails. Work through the layers: is the web service running, is it listening, and can a visitor reach it. You will find that the reboot revealed two old mistakes, because the service was never set to start at boot and the firewall does not know the web port. Fix everything for good, so that the next reboot does not cause the same trouble.',
    task: 'Bring the website back permanently: start nginx, make it start at boot, and open port 80 for TCP. Prove it with <code>nc -zv 192.168.1.50 80</code>.',
    hint: 'systemctl status nginx, sudo systemctl start nginx, sudo systemctl enable nginx, sudo ufw allow 80/tcp, then nc -zv 192.168.1.50 80',
    setup: ({ sys }) => { sys.svc.nginx = false; sys.enabled.nginx = false; sys.fw = ['22/tcp']; },
    check: v => v.sys.svc.nginx && v.sys.enabled.nginx && v.sys.fw.includes('80/tcp') && v.sys.fw.every(p => ['22/tcp', '80/tcp'].includes(p)) && v.ran(/^nc\s+-zv\s+192\.168\.1\.50\s+80/),
  },
  {
    id: 'c8-sc-slow', title: 'Scenario 2: Slow and full',
    body: 'The users complain that everything on the server is slow, and the monitoring shows that the disk is almost full. There are two culprits, one program that eats the processor and one huge file that eats the disk. Find both with the tools for processes and disk space, then stop the program and remove only the file that is safe to remove. Finish like a professional by writing down what you found, so that the next administrator does not have to search again.',
    task: 'Stop the runaway program, bring the disk below 70% full, and save the name of the program and the name of the huge log file in <code>~/cause.txt</code>. Keep <code>/var/log/auth.log</code>.',
    hint: 'uptime, ps aux, df -h, du -sh /var/log/*, find /var/log -name "*.log", kill (it may need kill -9 PID), rm the huge log, then echo "report-gen and debug.log" > ~/cause.txt',
    setup: ({ sys, put, user }) => {
      sys.extra.push({ pid: 4321, user, cpu: 97.3, mem: 12.1, cmd: '/opt/tools/report-gen --loop', stubborn: true }, { pid: 4410, user, cpu: 0.3, mem: 1.0, cmd: '/opt/tools/report-viewer' });
      put('/var/log/app/debug.log', 'debug trace...\n', { sz: 13.1 * 2 ** 30 });
      put('/var/log/app/app.log', 'app started\n');
    },
    check: v => !v.sys.extra.some(p => p.pid === 4321) && v.sys.extra.some(p => p.pid === 4410) && v.disk < 70 && !!v.node('/var/log/auth.log') && /report-gen/.test(src(v, '~/cause.txt')) && /debug\.log/.test(src(v, '~/cause.txt')),
  },
  {
    id: 'c8-sc-deploy', title: 'Scenario 3: The deployment that never arrives',
    body: 'The deployment script `~/scripts/deploy.sh` should copy the report to the server web01, but nothing ever arrives there. The script is not even executable, and when it runs, the copy is refused because the server does not know you yet. Use what you learned about permissions, scripts and secure logins to repair the whole chain. The proof is simple: the file must exist on web01 with the same content as your local copy.',
    task: 'Make <code>~/scripts/deploy.sh</code> deliver <code>~/projects/report.txt</code> to <code>/home/deploy/</code> on web01. Fix permissions and logins, and then run the script.',
    hint: 'cd ~/scripts, ./deploy.sh (refused), chmod +x deploy.sh, ./deploy.sh (the copy fails), ssh-keygen -t ed25519, ssh-copy-id deploy@web01, then ./deploy.sh again',
    setup: ({ put, user }) => { put(`/home/${user}/scripts/deploy.sh`, '#!/bin/bash\necho Deploying...\nscp ~/projects/report.txt deploy@web01:/home/deploy/\necho Deploy finished\n', { m: '644' }); },
    check: v => x(v, '~/scripts/deploy.sh') && v.sys.remote.web01.files['/home/deploy/report.txt'] === src(v, '~/projects/report.txt') && !!v.read('~/.ssh/id_ed25519.pub') && v.ran(/deploy\.sh\s*$/),
  },
];

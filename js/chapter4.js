/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter 4: Processes and Resources. Lessons teach processes, resources, services, logs and cron; scenarios combine them with earlier chapters.
// Text uses `backticks` for code and **double stars** for bold. Translations are added in i18n files by id.
export const lessons4 = [
  {
    id: 'c4-ps', title: 'What is running?',
    body: "Every program that is running on a Linux machine is called a process, and each process has a number called its process ID, or PID. The command `ps` shows only the processes started from your own terminal, which is usually just your shell. To see everything on the system, run `ps aux`, where the letters ask for all users, with their names, and for processes that have no terminal. Each line lists the owner of the process, its PID, how much processor time and memory it uses, and the command that started it. Process number 1 is the first one the system starts, and every other process descends from it. Some processes belong to root, some to service accounts such as `www-data`, and some to you, and this tells you at a glance who is responsible for what. Reading this list is the first step in finding out why a server feels slow or behaves strangely.",
    task: 'Run <code>ps</code> to see your own processes, then <code>ps aux</code> to see every process on the system.',
    hint: 'ps, then ps aux',
    check: v => v.ran(/^ps\s*$/) && v.ran(/^ps\s+(-?aux|-ef|-e)/),
  },
  {
    id: 'c4-resources', title: "Watching the machine's health",
    body: "A server has a limited amount of processor time, memory, and disk space, and a good administrator checks them regularly. The command `uptime` shows how long the machine has been running and three load averages, which tell you how busy the processor was over the last 1, 5, and 15 minutes. As a rough rule, a load below the number of processor cores is healthy. The command `free -h` shows memory in human readable units such as megabytes and gigabytes, with the total, the used, and the free amount. The command `top` shows a live list of processes sorted by how much processor they use, so the busiest program is always on top. In a real terminal `top` keeps refreshing until you press `q`, while in this lab it prints one snapshot. Together these three tools answer the first question of every performance problem, which is what is using the resources.",
    task: 'Run <code>uptime</code>, <code>free -h</code>, and <code>top</code>, and look at the load and the busiest process.',
    hint: 'uptime, free -h, top',
    check: v => v.ran(/^uptime/) && v.ran(/^free\s+-h/) && v.ran(/^top/),
  },
  {
    id: 'c4-disk', title: 'Disk space',
    body: "A full disk is one of the most common causes of server outages, because programs can no longer write logs, databases, or temporary files. The command `df -h` shows every file system with its size, how much is used, how much is free, and the percentage used. The letter `h` stands for human readable, so you see gigabytes instead of long numbers. When the disk is filling up, the next question is which folder is responsible, and `du` answers it. The command `du -sh /var/log` prints the total size of one folder, where `-s` means a single summary and `-h` again means readable sizes. With a wildcard, `du -sh /var/log/*` gives one line per item, so the biggest one stands out immediately. Alert thresholds are often set around 80 percent, because cleaning up is much easier before the disk is completely full.",
    task: 'Check the disk with <code>df -h</code>, then measure the size of your projects folder with <code>du -sh ~/projects</code>.',
    hint: 'df -h, then du -sh ~/projects',
    check: v => v.ran(/^df\s+-h/) && v.ran(/^du\s+-(sh|hs)\s+\S*projects/),
  },
  {
    id: 'c4-find-proc', title: 'Finding a process',
    body: "On a busy server `ps aux` prints dozens of lines, so you rarely read it from top to bottom. Instead you filter it with the pipes you learned in Chapter 2, for example `ps aux | grep nginx` to show only the lines that mention nginx. This works because each process line contains the full command, so any word in it can be searched. When you only need the numbers, `pgrep nginx` prints just the PIDs of the matching processes, one per line. Combined with `wc -l`, as in `pgrep nginx | wc -l`, it also counts how many copies are running. A web server normally runs one master process plus one or more workers, so seeing several lines is not a sign of trouble. Always note the PID of the process you care about, because that number is what you use to control it.",
    task: 'Show only the nginx processes with <code>ps aux | grep nginx</code>, then print just their PIDs with <code>pgrep nginx</code>.',
    hint: 'ps aux | grep nginx, then pgrep nginx',
    check: v => v.ran(/ps\s+aux\s*\|\s*grep\s+nginx/) && v.ran(/^pgrep\s+nginx/),
  },
  {
    id: 'c4-kill', title: 'Ending processes',
    body: "Sometimes a program hangs or misbehaves, and you need to stop it. The command `kill` does not literally kill, it sends a signal to the process whose PID you give. The default signal, called TERM, asks the program to shut down politely, so it can save its data and clean up. If the program ignores that request, `kill -9` sends the KILL signal, which the system enforces immediately and which the program cannot refuse. Use the polite signal first, because a forced kill can leave temporary files or half written data behind. The command `pkill name` works like `kill` but finds the process by name instead of by number, which is convenient and also riskier. You can only stop your own processes, and for processes owned by root you need `sudo`, in line with what you learned about permissions.",
    task: 'A helper called <code>sleep-worker</code> is running. Find its PID with <code>pgrep sleep-worker</code>, then end it with <code>kill</code> followed by the PID.',
    hint: 'pgrep sleep-worker, then kill 3100',
    check: v => !v.sys.extra.some(p => p.cmd.includes('sleep-worker')) && v.ran(/^pgrep\s+sleep-worker/) && v.ran(/^kill\s/),
  },
  {
    id: 'c4-service', title: 'Services that start at boot',
    body: "A service is a program that runs in the background, such as a web server or the SSH server, and systemd is the manager that controls them. You already know `start`, `stop`, and `status`, but a service has two separate states: whether it is running now, and whether it will start automatically when the machine boots. The command `systemctl is-active nginx` answers the first question, and `systemctl is-enabled nginx` answers the second. The commands `sudo systemctl enable nginx` and `sudo systemctl disable nginx` change the boot behavior without touching the current state. This difference causes a classic problem: you fix a service by starting it, the machine reboots a month later, and the service stays down because nobody enabled it. After every repair, ask yourself both questions. The `status` output shows both facts, in its Loaded and Active lines.",
    task: 'Check <code>systemctl is-active nginx</code>, turn off its start at boot with <code>sudo systemctl disable nginx</code>, confirm with <code>systemctl is-enabled nginx</code>, and then turn it back on with <code>sudo systemctl enable nginx</code>.',
    hint: 'systemctl is-active nginx, sudo systemctl disable nginx, systemctl is-enabled nginx, sudo systemctl enable nginx',
    check: v => v.sys.enabled.nginx && v.ran(/^systemctl\s+is-active\s+nginx/) && v.ran(/^(sudo\s+)?systemctl\s+disable\s+nginx/) && v.ran(/^systemctl\s+is-enabled\s+nginx/) && v.ran(/^(sudo\s+)?systemctl\s+enable\s+nginx/),
  },
  {
    id: 'c4-journal', title: 'Reading service logs',
    body: "When a service fails, its own log usually says why, and systemd collects these logs in one place called the journal. The command `journalctl -u nginx` shows the log lines of one service, where `-u` stands for unit. Add `-n 5` to see only the last five lines, which is usually where the explanation is. Every line has a timestamp, the machine name, the program, and its message. Error messages often contain phrases such as `failed`, `denied`, or `Address already in use`, which you can search for with `grep`. Compare this with the log files in /var/log that you used in the first chapters, because some programs write there and others write to the journal. When a service does not start, the order is always the same: look at its status, then read its log, and only then change something.",
    task: 'Read the last 3 lines of the nginx log with <code>journalctl -u nginx -n 3</code>, then read the complete ssh log with <code>journalctl -u ssh</code>.',
    hint: 'journalctl -u nginx -n 3, then journalctl -u ssh',
    check: v => v.ran(/^(sudo\s+)?journalctl\s+(-u\s*nginx\s+-n\s*3|-n\s*3\s+-u\s*nginx)/) && v.ran(/^(sudo\s+)?journalctl\s+-u\s*ssh\s*$/),
  },
  {
    id: 'c4-cron', title: 'Scheduling with cron',
    body: "Administrators do not want to run the same maintenance task by hand every night, so they schedule it with cron. A cron job is one line with five time fields followed by the command: minute, hour, day of the month, month, and day of the week. A star means every value, so `0 2 * * *` means at 2:00 every day, and `30 8 * * 1` means 8:30 every Monday. The list of jobs for a user is called a crontab, and `crontab -l` prints it. In a real system you edit it with `crontab -e`, but here you write the line into a file and install that file with `crontab FILE`. Always use the full path to scripts in a cron job, because cron does not run in your normal folder. Make sure the script is executable first, since cron obeys the same permissions as everyone else.",
    task: 'Save the line <code>0 2 * * * /usr/local/bin/backup.sh</code> into a file <code>~/mycron</code> with <code>echo</code>, install it with <code>crontab ~/mycron</code>, and check it with <code>crontab -l</code>.',
    hint: 'echo "0 2 * * * /usr/local/bin/backup.sh" > ~/mycron, then crontab ~/mycron, then crontab -l',
    check: v => /backup\.sh/.test(v.sys.cron) && v.ran(/^crontab\s+-l/),
  },
];

export const scenarios4 = [
  {
    id: 'c4-sc-runaway', title: 'Scenario 1: The runaway process',
    body: "Users complain that the server has become painfully slow. The monitoring dashboard shows that the processor is almost fully used, so one process must be out of control. Two similar looking programs are running under your account, and only one of them is the culprit. Find it, stop it for good, and make sure the harmless one and the web server keep running.",
    task: 'Find the process that is eating the processor and end it, keeping everything else alive. It may not obey a polite request.',
    hint: 'top or ps aux shows the process with the highest %CPU. Try kill with its PID first, and if it survives, use kill -9 with the PID',
    setup: ({ sys, user }) => { sys.extra.push({ pid: 4321, user, cpu: 97.3, mem: 12.1, cmd: '/opt/tools/report-gen --loop', stubborn: true }, { pid: 4410, user, cpu: 0.3, mem: 1.0, cmd: '/opt/tools/report-viewer' }); },
    check: v => !v.sys.extra.some(p => p.pid === 4321) && v.sys.extra.some(p => p.pid === 4410) && v.sys.svc.nginx && v.ran(/^(ps|top)/),
  },
  {
    id: 'c4-sc-disk', title: 'Scenario 2: The disk is full',
    body: "The web server crashed overnight, and the monitoring system reports that the disk is full. A server cannot write logs or temporary files without free space, so the first job is to find out what is eating the disk. One folder under /var/log is huge, while the other logs there are small and still needed for audits. Remove only the file that causes the problem, then bring the web server back up. Chapter 2 taught you how to be careful with deleting, and this is the moment to use that care.",
    task: 'Find what fills the disk with <code>df -h</code> and <code>du -sh /var/log/*</code>, delete only the huge file, check that the usage is below 80 percent, and start nginx again.',
    hint: 'df -h, then du -sh /var/log/*, then du -sh /var/log/app/*, then rm only the huge file, df -h again, and sudo systemctl start nginx',
    setup: ({ put, sys }) => {
      put('/var/log/app', null);
      put('/var/log/app/debug.log', 'debug trace...\n', { sz: 13.1 * 2 ** 30 });
      put('/var/log/app/app.log', '2026-12-12 INFO started\n');
      sys.svc.nginx = false;
    },
    check: v => !v.node('/var/log/app/debug.log') && !!v.node('/var/log/app/app.log') && !!v.node('/var/log/auth.log') && v.disk < 80 && v.sys.svc.nginx && v.ran(/^du\s/),
  },
  {
    id: 'c4-sc-rogue', title: 'Scenario 3: The port that was taken',
    body: "After a reboot the web site is down, and the web server does not start when you try. Someone also noticed that nobody ever enabled the service, so it would not have come back on its own anyway. The service log should tell you why the start fails. Fix everything so that the site answers again and survives the next reboot, without disturbing the SSH service that you are using. Combine what you learned about logs, ports, processes, services, and permissions.",
    task: 'Make <code>curl localhost</code> return the welcome page again, and make sure nginx will also start at boot. Do not stop the ssh service.',
    hint: 'systemctl status nginx, journalctl -u nginx, ss -tuln shows who holds port 80, sudo kill PID (the intruder belongs to root), then sudo systemctl start nginx, sudo systemctl enable nginx, curl localhost',
    setup: ({ sys }) => {
      sys.svc.nginx = false; sys.enabled.nginx = false;
      sys.extra.push({ pid: 777, user: 'root', cpu: 0.5, mem: 1.2, cmd: 'python3 -m http.server 80', port: 80 });
      sys.journal.nginx.push('Dec 11 10:31:05 net-lab nginx[690]: bind() to 0.0.0.0:80 failed (98: Address already in use)', 'Dec 11 10:31:05 net-lab systemd[1]: Failed to start A high performance web server.');
    },
    check: v => v.sys.svc.nginx && v.sys.enabled.nginx && !v.sys.extra.some(p => p.pid === 777) && v.sys.svc.ssh && v.ran(/^curl\s.*localhost/),
  },
];

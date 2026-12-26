/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter 7: Shell Scripting. Lessons teach scripts, variables, arguments, conditions, loops, exit codes, functions and a scheduled backup.
// Text uses `backticks` for code. Translations are added in i18n files by id.
// Checks run the learner's scripts with v.exec(line), which works on a copy of the lab and restores it afterwards.
const src = (v, p) => v.read(p) ?? '';
const x = (v, p) => (+(v.node(p)?.m[0] ?? 0) & 1) === 1;
const out = (v, line) => v.exec(line).out;

export const lessons7 = [
  {
    id: 'c7-first', title: 'Your first script',
    body: 'A script is a plain text file of commands that the shell runs one after another, so anything you can type by hand can be saved and repeated. Without an editor you can build a file line by line with `echo` in single quotes and the redirects from Chapter 2, where `>` starts the file and `>>` adds a line at the end. The first line of a script is usually `#!/bin/bash`, called the shebang, which tells the system which program should run the file. Every other line that starts with `#` is a comment that the shell ignores, so use comments to explain your work. A new file is not allowed to run yet, so you give it the execute permission with `chmod +x hello.sh`. You then start it with `./hello.sh`, where the `./` tells the shell to look in the current folder, because typing only `hello.sh` fails with command not found. You can also run a script without the permission by handing it to the shell with `bash hello.sh`.',
    task: 'Create <code>~/hello.sh</code> with the two lines <code>#!/bin/bash</code> and <code>echo Hello, world!</code> (build it with <code>echo</code> and redirects), make it executable with <code>chmod +x</code>, and run it with <code>./hello.sh</code>.',
    hint: "echo '#!/bin/bash' > hello.sh, then echo 'echo Hello, world!' >> hello.sh, then chmod +x hello.sh, then ./hello.sh",
    check: v => src(v, '~/hello.sh').startsWith('#!/bin/bash') && x(v, '~/hello.sh') && out(v, '~/hello.sh') === 'Hello, world!' && v.ran(/^\.\/hello\.sh\s*$/),
  },
  {
    id: 'c7-vars', title: 'Variables',
    body: 'Variables let a script store a value once and use it many times, which makes scripts easy to change later. You create one with `NAME=value`, and there must be no spaces around the equals sign. You read it by putting a dollar sign in front, so `echo $NAME` prints the stored value. Double quotes still allow variables to expand, as in `echo "Server: $SERVER"`, while single quotes print the text exactly as typed and stop the expansion. The shell also provides ready-made variables such as `$USER` for your name, `$HOME` for your home folder, and `$PWD` for the current folder. The output of a command can be stored too with `$(command)`, so `TODAY=$(date +%F)` saves the date of today. Variables from the terminal live only in that session, so the usual way is to set them at the top of the script, and remember to use single quotes when you write a line that contains a dollar sign into a file.',
    task: 'Create <code>~/vars.sh</code> that sets the variable <code>SERVER=web01</code> and prints <code>Server: web01</code> by using that variable, make it executable, and run it.',
    hint: "echo 'SERVER=web01' > vars.sh, then echo 'echo \"Server: $SERVER\"' >> vars.sh, then chmod +x vars.sh, then ./vars.sh",
    check: v => /^SERVER=web01$/m.test(src(v, '~/vars.sh')) && /\$\{?SERVER\}?/.test(src(v, '~/vars.sh')) && x(v, '~/vars.sh') && out(v, '~/vars.sh') === 'Server: web01' && v.ran(/vars\.sh\s*$/),
  },
  {
    id: 'c7-args', title: 'Arguments',
    body: 'Scripts become much more useful when they accept input, which you give as arguments after the script name, such as `./greet.sh Maria`. Inside the script, `$1` is the first argument, `$2` is the second, and so on. The variable `$#` holds the number of arguments, and `$@` stands for all of them together. The name `$0` is the name of the script itself. If an argument is missing, its variable is simply empty, which you will handle with conditions in the next lesson. Be careful to use single quotes when you write a line with `$1` into a file with `echo`, otherwise your current shell replaces `$1` with nothing before the line is saved. Arguments turn one script into a tool that works for any file, name or server you hand it.',
    task: 'Create <code>~/greet.sh</code> that prints <code>Hello, NAME</code> for its first argument, make it executable, and run <code>./greet.sh Maria</code>.',
    hint: "echo 'echo \"Hello, $1\"' > greet.sh, then chmod +x greet.sh, then ./greet.sh Maria",
    check: v => x(v, '~/greet.sh') && out(v, '~/greet.sh Maria') === 'Hello, Maria' && out(v, '~/greet.sh Tom') === 'Hello, Tom' && v.ran(/^\.\/greet\.sh\s+Maria/),
  },
  {
    id: 'c7-if', title: 'Making decisions',
    body: 'Scripts decide what to do with an `if` statement, which runs commands only when a condition is true. The condition is usually written in square brackets with spaces inside them, such as `[ -f report.txt ]`, which is true when that file exists. Useful file tests are `-f` for a file, `-d` for a folder, `-e` for anything that exists, and `-r` for a readable file. Text is compared with `=` and `!=`, and numbers with `-eq`, `-gt` and `-lt`, as in `[ "$1" = "yes" ]` or `[ $COUNT -gt 3 ]`. The full form is `if CONDITION; then COMMANDS; else COMMANDS; fi`, and every `if` must end with `fi`. In a script file you can put each part on its own line, but a single line with semicolons works as well. Always put variables in double quotes inside the brackets, because an empty variable would otherwise break the test.',
    task: 'Create <code>~/check.sh</code> that takes a path as its first argument and prints <code>exists</code> when it is a file and <code>missing</code> otherwise, make it executable, and run it on <code>~/readme.txt</code> and on <code>~/nothing.txt</code>.',
    hint: "echo 'if [ -f \"$1\" ]; then echo exists; else echo missing; fi' > check.sh, then chmod +x check.sh, then ./check.sh ~/readme.txt, then ./check.sh ~/nothing.txt",
    check: v => x(v, '~/check.sh') && out(v, '~/check.sh ~/readme.txt') === 'exists' && out(v, '~/check.sh ~/nothing.txt') === 'missing' && v.ran(/^\.\/check\.sh\s+\S*readme\.txt/) && v.ran(/^\.\/check\.sh\s+\S*nothing\.txt/),
  },
  {
    id: 'c7-for', title: 'Loops',
    body: 'A loop repeats commands, so a job that would take twenty commands takes only a few lines. The `for` loop runs once for every item in a list, as in `for NAME in web01 db01 web02; do echo "Checking $NAME"; done`. In each round the variable, here `NAME`, holds the current item, which you read with `$NAME`. The list can also come from wildcards, so `for f in ~/projects/*.csv` goes through every CSV file, or from a number range such as `{1..5}`, or from the output of a command with `$(...)`. The `while` loop repeats as long as a condition stays true, which is handy for counters such as `while [ $i -le 3 ]` together with `i=$((i+1))`. The double parentheses calculate with numbers, so `$((i+1))` adds one to `i`. Make sure that a `while` loop always changes something that makes its condition false in the end, because a loop that never stops would run forever.',
    task: 'Create <code>~/hosts.sh</code> that uses a <code>for</code> loop to print <code>Host: web01</code>, <code>Host: db01</code> and <code>Host: web02</code> in this order, make it executable, and run it.',
    hint: "echo 'for h in web01 db01 web02; do echo \"Host: $h\"; done' > hosts.sh, then chmod +x hosts.sh, then ./hosts.sh",
    check: v => /\bfor\b/.test(src(v, '~/hosts.sh')) && x(v, '~/hosts.sh') && out(v, '~/hosts.sh') === 'Host: web01\nHost: db01\nHost: web02' && v.ran(/hosts\.sh\s*$/),
  },
  {
    id: 'c7-exit', title: 'Exit codes',
    body: 'Every command ends with an exit code, a number that tells the shell whether it worked, where 0 means success and any other number means failure. You can see the code of the last command in the variable `$?`, so `grep root /etc/passwd` followed by `echo $?` prints 0, while a search that finds nothing prints 1. The operator `&&` runs the next command only if the previous one succeeded, as in `mkdir backup && echo created`. The operator `||` runs the next command only if the previous one failed, as in `ls /nonexistent || echo missing`. Your own scripts report a result with `exit 0` for success or `exit 1` for a problem, and the caller reads it with `$?`. A script ends at its first `exit`, so the usual pattern is to print an error message and then exit with a non-zero code. Monitoring tools and cron depend on these codes, which is why a script that always exits with 0 can hide real failures.',
    task: 'Create <code>~/fail.sh</code> that prints <code>Something broke</code> and exits with code 3, make it executable, run it, and show its exit code with <code>echo $?</code>. Then run <code>ls /nonexistent || echo missing</code>.',
    hint: "echo 'echo Something broke; exit 3' > fail.sh, then chmod +x fail.sh, then ./fail.sh, then echo $?, then ls /nonexistent || echo missing",
    check: v => { const r = v.exec('~/fail.sh'); return x(v, '~/fail.sh') && r.out === 'Something broke' && r.st === 3 && v.ran(/^\.\/fail\.sh\s*$/) && v.ran(/^echo\s+\$\?/) && v.ran(/\|\|\s*echo\s/); },
  },
  {
    id: 'c7-func', title: 'Functions',
    body: 'A function is a named block of commands that you define once and then call as often as you like, which avoids repeating code. You define it with `name() { commands; }` and you call it just by writing its name. Inside a function the arguments work like script arguments, so `$1` is the first value you pass when you call it. A function can print output, which the caller can capture with `$(name arg)`, or it can finish with `return 0` or `return 1` to report success or failure. Variables inside a function are shared with the rest of the script unless you declare them with `local`. The definition must come before the first call, because the shell reads a script from top to bottom. Functions turn a long script into small named steps that read almost like a description of the job.',
    task: 'Create <code>~/funcs.sh</code> that defines a function <code>welcome</code> printing <code>Welcome, NAME!</code> for its first argument, then calls it for <code>Ann</code> and for <code>Bo</code>. Make it executable and run it.',
    hint: "echo 'welcome() { echo \"Welcome, $1!\"; }' > funcs.sh, then echo 'welcome Ann' >> funcs.sh, then echo 'welcome Bo' >> funcs.sh, then chmod +x funcs.sh, then ./funcs.sh",
    check: v => /welcome\s*\(\s*\)/.test(src(v, '~/funcs.sh')) && x(v, '~/funcs.sh') && out(v, '~/funcs.sh') === 'Welcome, Ann!\nWelcome, Bo!' && v.ran(/^\.\/funcs\.sh\s*$/),
  },
  {
    id: 'c7-backup', title: 'A backup that runs by itself',
    body: 'Now you can combine everything into a useful script, and a classic example is a backup. The script stores the date with `DATE=$(date +%F)`, which gives a name like 2026-12-13, so every day gets its own folder. It creates the folder with `mkdir -p`, copies the files with `cp -r`, and reports what it did. Variables keep the script easy to change, because a folder name is written in one place and used everywhere. A script like this is started automatically by cron, using the schedule format from Chapter 4. Cron runs without your terminal, so the schedule must contain the full path of the script, which is why `$HOME` is handy, as in `echo "0 2 * * * $HOME/mybackup.sh"`. After you install the schedule with `crontab`, check it with `crontab -l`.',
    task: 'Create <code>~/mybackup.sh</code> that copies <code>~/projects</code> into a new folder named <code>~/backup-DATE</code> (use <code>date +%F</code>) and prints <code>Backup finished</code>. Make it executable, run it, then schedule it for 02:00 every night with cron.',
    hint: "echo 'DATE=$(date +%F)' > mybackup.sh, then echo 'mkdir -p ~/backup-$DATE' >> mybackup.sh, then echo 'cp -r ~/projects ~/backup-$DATE' >> mybackup.sh, then echo 'echo Backup finished' >> mybackup.sh, then chmod +x mybackup.sh, then ./mybackup.sh, then echo \"0 2 * * * $HOME/mybackup.sh\" > mycron, then crontab mycron, then crontab -l",
    check: v => x(v, '~/mybackup.sh') && !!v.node('~/backup-2026-12-13/projects/report.txt') && /^0 2 \* \* \* \S*mybackup\.sh/m.test(v.sys.cron) && v.ran(/^\.\/mybackup\.sh/) && v.ran(/^crontab\s+-l/),
  },
];

const AUTH7 = [
  'Dec 12 03:10:01 sshd[701]: Failed password for root from 203.0.113.45 port 40001 ssh2',
  'Dec 12 03:10:04 sshd[701]: Failed password for admin from 203.0.113.45 port 40002 ssh2',
  'Dec 12 03:11:09 sshd[702]: Failed password for root from 198.51.100.7 port 41011 ssh2',
  'Dec 12 03:12:15 sshd[703]: Accepted publickey for student from 192.168.1.20 port 50211',
  'Dec 12 03:12:40 sshd[704]: Failed password for test from 203.0.113.80 port 42001 ssh2',
  'Dec 12 03:12:44 sshd[704]: Failed password for test from 203.0.113.80 port 42002 ssh2',
  'Dec 12 03:12:49 sshd[704]: Failed password for test from 203.0.113.80 port 42003 ssh2',
  'Dec 12 03:13:01 sshd[705]: Failed password for root from 203.0.113.45 port 40003 ssh2',
  'Dec 12 03:13:09 sshd[705]: Failed password for root from 198.51.100.7 port 41012 ssh2',
  'Dec 12 03:13:20 sshd[706]: Failed password for pi from 203.0.113.45 port 40004 ssh2',
].join('\n') + '\n';
const AUTH_ALT = ['10.9.8.7', '10.9.8.7', '10.9.8.7', '10.9.8.8', '10.9.8.8', '10.9.8.9'].map((ip, i) => `Dec 13 01:00:0${i} sshd[9]: Failed password for root from ${ip} port 5000${i} ssh2`).join('\\n');

export const scenarios7 = [
  {
    id: 'c7-sc-broken', title: 'Scenario 1: The script that will not run',
    body: 'A colleague left you the script `~/scripts/report.sh`, which should tell the team how many errors the server log contains. It does not run when you start it, and when you finally get it to run, the output looks wrong. Look at the permissions, run the script, and read the file itself to find out what is wrong. Fix every problem inside the original file instead of writing a new script.',
    task: 'Make <code>~/scripts/report.sh</code> run and print <code>Errors found: 4</code>. Fix what is wrong with the file itself.',
    hint: 'cd ~/scripts, ./report.sh (refused), ls -l, chmod +x report.sh, ./report.sh (the number is missing), cat report.sh (a variable name has a typo), sed -i \'s/COUNTT/COUNT/\' report.sh, then ./report.sh again',
    setup: ({ put, user }) => { put(`/home/${user}/scripts/report.sh`, '#!/bin/bash\n# Counts the ERROR lines of the server log\nLOG=~/projects/server.log\nCOUNT=$(grep -c ERROR $LOG)\necho "Errors found: $COUNTT"\n', { m: '644' }); },
    check: v => x(v, '~/scripts/report.sh') && out(v, '~/scripts/report.sh') === 'Errors found: 4' && /^#!\/bin\/bash/.test(src(v, '~/scripts/report.sh')) && /grep/.test(src(v, '~/scripts/report.sh')) && v.ran(/report\.sh\s*$/),
  },
  {
    id: 'c7-sc-health', title: 'Scenario 2: The health check',
    body: 'The team wants a small tool that checks whether a service is running, so that monitoring can call it with the name of any service. When the service is active it must print a short OK message and finish with exit code 0. When the service is not active it must print a FAIL message and finish with exit code 1, because monitoring reads that code. Remember how `systemctl is-active` reports its answer, and test the tool on a service that is running and on one that is not.',
    task: 'Create the executable script <code>~/healthcheck.sh</code>. For a running service such as <code>ssh</code> it prints <code>OK: ssh is running</code> and exits with 0. For a stopped service such as <code>nginx</code> it prints <code>FAIL: nginx is down</code> and exits with 1.',
    hint: "systemctl is-active ssh, then echo 'if [ \"$(systemctl is-active $1)\" = \"active\" ]; then echo \"OK: $1 is running\"; exit 0; else echo \"FAIL: $1 is down\"; exit 1; fi' > healthcheck.sh, then chmod +x healthcheck.sh, then ./healthcheck.sh ssh, then ./healthcheck.sh nginx, then echo $?",
    setup: ({ sys }) => { sys.svc.nginx = false; },
    check: v => { const a = v.exec('~/healthcheck.sh ssh'), b = v.exec('~/healthcheck.sh nginx'); return x(v, '~/healthcheck.sh') && a.out === 'OK: ssh is running' && a.st === 0 && b.out === 'FAIL: nginx is down' && b.st === 1 && v.ran(/^\.\/healthcheck\.sh\s+ssh/) && v.ran(/^\.\/healthcheck\.sh\s+nginx/); },
  },
  {
    id: 'c7-sc-blocker', title: 'Scenario 3: The automatic blocker',
    body: 'Attackers keep guessing passwords, and blocking them by hand every morning wastes time. The file `/var/log/auth.log` lists every failed login together with the address it came from. Write a script that finds every address with three or more failed logins and blocks each of them in the firewall, but leaves addresses with fewer failures alone. Run it with sudo, because firewall rules need root. Be careful to build the list of addresses with commands instead of typing them, because tomorrow the log will contain different addresses and the script must still work.',
    task: 'Create the executable script <code>~/blocker.sh</code> that blocks every address with 3 or more <code>Failed password</code> lines in <code>/var/log/auth.log</code> using <code>ufw deny from</code>, and run it with <code>sudo</code>. Do not block <code>198.51.100.7</code> or <code>192.168.1.20</code>.',
    hint: "grep 'Failed password' /var/log/auth.log | cut -d ' ' -f 10 | sort | uniq gives the addresses, grep -c counts per address, and a for loop with an if ties it together: echo 'for ip in $(grep \"Failed password\" /var/log/auth.log | cut -d \" \" -f 10 | sort | uniq); do' > blocker.sh, then echo 'n=$(grep \"Failed password\" /var/log/auth.log | grep -c \"$ip\")' >> blocker.sh, then echo 'if [ \"$n\" -ge 3 ]; then ufw deny from $ip; fi' >> blocker.sh, then echo 'done' >> blocker.sh, then chmod +x blocker.sh, then sudo ./blocker.sh",
    setup: ({ write }) => { write('/var/log/auth.log', AUTH7); },
    check: v => {
      const t = src(v, '~/blocker.sh');
      if (!x(v, '~/blocker.sh') || !/\bfor\b/.test(t) || !/ufw\s+deny/.test(t) || !v.ran(/^sudo\s+(\.\/|~\/|bash\s+)\S*blocker\.sh/)) return false;
      if (!v.sys.deny.includes('203.0.113.45') || !v.sys.deny.includes('203.0.113.80') || v.sys.deny.includes('198.51.100.7') || v.sys.deny.includes('192.168.1.20')) return false;
      // The script must work on a different log too, not only on the addresses of today.
      const r = v.exec(`printf '${AUTH_ALT}\\n' > /var/log/auth.log; sudo ~/blocker.sh`, s => [...s.deny]);
      return r.probe.includes('10.9.8.7') && !r.probe.includes('10.9.8.8') && !r.probe.includes('10.9.8.9');
    },
  },
];

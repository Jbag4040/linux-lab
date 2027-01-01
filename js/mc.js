/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Multiple-choice exams: the Midterm (after Chapter 4) and the Final Exam (after Chapter 8). Pass mark is 70%.
// Question format: Q(id, stem, options, indexOfCorrectOption, neutral). A neutral question has options that are
// commands or numbers and never need translating, so only its stem is translated (see i18n-course-xx.js).
// The app shuffles the order of questions and options on every attempt.
const Q = (id, s, o, a, n = false) => ({ id, s, o, a, n });

export const midtermQs = [
  Q('m01', 'Which command prints the folder you are currently in?', ['`pwd`', '`ls`', '`cd`', '`whoami`'], 0, true),
  Q('m02', 'What does the command `echo hi > notes.txt` do?', ['It saves the word hi into notes.txt and replaces what was there', 'It prints hi on the screen and changes nothing else', 'It adds hi to the end of notes.txt and keeps the old lines', 'It deletes notes.txt and prints hi'], 0),
  Q('m03', 'You can ping `8.8.8.8` but `ping example.com` fails. What is the most likely problem?', ['Name resolution (DNS)', 'The network cable', 'The default gateway', 'The SSH service'], 0),
  Q('m04', 'Which command lets TCP traffic to port 443 through the firewall?', ['`sudo ufw allow 443/tcp`', '`sudo ufw deny 443`', '`ufw status`', '`sudo ufw delete 443`'], 0, true),
  Q('m05', 'Which command shows only the lines containing Failed in `/var/log/auth.log`?', ['`grep Failed /var/log/auth.log`', '`cat Failed /var/log/auth.log`', '`ls Failed /var/log/auth.log`', '`find Failed /var/log/auth.log`'], 0, true),
  Q('m06', 'Which command copies every CSV file of the current folder into `~/archive`?', ['`cp *.csv ~/archive`', '`mv *.csv ~/archive`', '`rm *.csv ~/archive`', '`ls *.csv > ~/archive`'], 0, true),
  Q('m07', 'Which command counts the lines of `server.log` that contain ERROR?', ['`grep ERROR server.log | wc -l`', '`wc -l ERROR server.log`', '`cat ERROR | grep server.log`', '`sort ERROR server.log`'], 0, true),
  Q('m08', 'What does the pipe character `|` do?', ['It sends the output of the left command into the right command', 'It saves the output of a command into a file', 'It runs two commands on two different files at once', 'It stops the second command when the first one fails'], 0),
  Q('m09', 'What does `sort names.txt | uniq -c | sort -rn` show?', ['Every different name with how many times it appears, the most frequent first', 'The names in alphabetical order with all duplicates removed silently', 'The number of lines in names.txt', 'Only the names that appear exactly once'], 0),
  Q('m10', 'Which command finds all files ending in .log under `/var/log`?', ['`find /var/log -name "*.log"`', '`grep -r .log /var/log`', '`ls /var/log *.log`', '`cat /var/log/.log`'], 0, true),
  Q('m11', 'Which command shows your user name together with your user ID and groups?', ['`id`', '`pwd`', '`ls -l`', '`chown`'], 0, true),
  Q('m12', 'A file shows `-rw-r-----`. Who may read it?', ['The owner and the members of the file group', 'Everyone on the system', 'Only the owner', 'Only the members of the file group'], 0),
  Q('m13', 'Which command makes `script.sh` executable for its owner?', ['`chmod u+x script.sh`', '`chmod 600 script.sh`', '`chown u+x script.sh`', '`sudo script.sh`'], 0, true),
  Q('m14', 'What permissions does `chmod 640 file` set?', ['Owner read and write, group read, others nothing', 'Owner read and write, group read and write, others read', 'Owner read, group read and write, others nothing', 'Owner full access, group read and execute, others nothing'], 0),
  Q('m15', 'Which command adds the existing user dana to the existing group support and keeps her other groups?', ['`sudo usermod -aG support dana`', '`sudo useradd support dana`', '`sudo groupadd dana support`', '`sudo chown support dana`'], 0, true),
  Q('m16', 'Which command lists every process on the system?', ['`ps aux`', '`ls -l`', '`df -h`', '`uptime`'], 0, true),
  Q('m17', 'Which command shows how full the disks are, in readable sizes?', ['`df -h`', '`free`', '`top`', '`ps aux`'], 0, true),
  Q('m18', 'A process ignores a normal `kill 4321`. What do you try next?', ['`kill -9 4321`', '`chmod 4321`', '`rm 4321`', '`ls 4321`'], 0, true),
  Q('m19', 'Which command makes nginx start automatically at boot?', ['`sudo systemctl enable nginx`', '`sudo systemctl start nginx`', '`systemctl status nginx`', '`sudo systemctl restart nginx`'], 0, true),
  Q('m20', 'What does the crontab line `0 2 * * * /usr/local/bin/backup.sh` do?', ['It runs the script every day at 02:00', 'It runs the script every 2 minutes', 'It runs the script every 2 hours', 'It runs the script once at 2 pm on the first day of the month'], 0),
];

export const finalQs = [
  Q('f01', 'Which command lists the TCP and UDP ports that are listening?', ['`ss -tuln`', '`ip route`', '`df -h`', '`ps aux`'], 0, true),
  Q('f02', 'Pinging the gateway works, but pinging `8.8.8.8` fails. Where is the fault most likely?', ['Past the gateway: the default route or the internet connection', 'In the DNS settings of the server', 'In the SSH service of the server', 'In the file permissions of the home folder'], 0),
  Q('f03', 'Which command stops the web server nginx properly?', ['`sudo systemctl stop nginx`', '`sudo kill nginx`', '`sudo rm nginx`', '`ufw stop nginx`'], 0, true),
  Q('f04', 'Which command shows the last 3 lines of `server.log`?', ['`tail -n 3 server.log`', '`head -n 3 server.log`', '`wc -l server.log`', '`cat -3 server.log`'], 0, true),
  Q('f05', 'Which command replaces every GET with POST inside `access.log` and changes the file itself?', ["`sed -i 's/GET/POST/' access.log`", "`sed 's/GET/POST/' access.log`", '`cut -d GET -f POST access.log`', '`grep POST access.log`'], 0, true),
  Q('f06', 'Which wildcard pattern matches `data1.csv` and `data2.csv` but not `report.txt`?', ['`*.csv`', '`*.log`', '`r*`', '`?.txt`'], 0, true),
  Q('f07', 'What is the difference between `>` and `>>`?', ['`>` replaces the file contents, `>>` adds to the end of the file', '`>` adds to the end of the file, `>>` replaces the file contents', '`>` writes to the screen, `>>` writes to a file', 'There is no difference'], 0),
  Q('f08', 'Which command reads `/etc/shadow` as an administrator?', ['`sudo cat /etc/shadow`', '`cat /etc/shadow`', '`chmod /etc/shadow`', '`ls /etc/shadow`'], 0, true),
  Q('f09', 'Which command gives the group ops ownership of `file.txt` and leaves its owner unchanged?', ['`sudo chgrp ops file.txt`', '`sudo chown ops file.txt`', '`sudo chmod ops file.txt`', '`sudo usermod ops file.txt`'], 0, true),
  Q('f10', 'What does the first letter d in `drwxr-xr-x` mean?', ['The item is a directory', 'The item is deleted', 'The item is a device driver', 'The item is protected'], 0),
  Q('f11', 'Running `./run.sh` says Permission denied. What is the most likely fix?', ['`chmod u+x run.sh`', '`sudo rm run.sh`', '`ufw allow run.sh`', '`kill run.sh`'], 0, true),
  Q('f12', 'Which command prints the process ID of nginx?', ['`pgrep nginx`', '`ls nginx`', '`id nginx`', '`df nginx`'], 0, true),
  Q('f13', 'Which command shows the last 5 journal lines of the ssh service?', ['`journalctl -u ssh -n 5`', '`cat ssh -n 5`', '`ss -u ssh`', '`ps ssh -n 5`'], 0, true),
  Q('f14', 'The load average is much higher than the number of processor cores. What does it tell you?', ['Work is waiting for the processor, so the machine is overloaded', 'The disk is almost full', 'The network is down', 'The server has just been rebooted'], 0),
  Q('f15', 'Which command shows which item inside `/var/log` uses the most space?', ['`du -sh /var/log/*`', '`df -h /var/log`', '`free /var/log`', '`ps /var/log`'], 0, true),
  Q('f16', 'Which command creates a modern SSH key pair?', ['`ssh-keygen -t ed25519`', '`ssh-copy-id -t ed25519`', '`scp -t ed25519`', '`sudo ssh -k`'], 0, true),
  Q('f17', 'Which command copies `report.txt` to the home folder of deploy on web01?', ['`scp report.txt deploy@web01:/home/deploy/`', '`ssh report.txt deploy@web01`', '`cp report.txt deploy@web01`', '`ssh-copy-id report.txt deploy@web01`'], 0, true),
  Q('f18', 'Which line in `sshd_config` forbids direct logins of the root user?', ['`PermitRootLogin no`', '`DenyRoot yes`', '`RootLogin off`', '`PasswordAuthentication root`'], 0, true),
  Q('f19', 'Which command installs the package tree?', ['`sudo apt install tree`', '`apt get tree`', '`sudo install tree`', '`dpkg tree`'], 0, true),
  Q('f20', 'What do the results of `nc -zv` tell you?', ['Connection refused means nothing listens on the port, a timeout points to a firewall', 'Connection refused means a firewall blocks the port, a timeout means nothing listens', 'Both results mean the server is switched off', 'Both results mean the port is open'], 0),
  Q('f21', 'Which command shows every hop on the way to `8.8.8.8`?', ['`traceroute 8.8.8.8`', '`ping 8.8.8.8`', '`dig 8.8.8.8`', '`nc 8.8.8.8`'], 0, true),
  Q('f22', 'Which command asks DNS for the mail servers of example.com?', ['`dig MX example.com`', '`nslookup MX`', '`curl MX example.com`', '`ping MX example.com`'], 0, true),
  Q('f23', 'You edited `/etc/netplan/01-net.yaml`. Which command applies the change?', ['`sudo netplan apply`', '`sudo systemctl restart netplan`', '`sudo ufw reload`', '`sudo ip apply`'], 0, true),
  Q('f24', 'Which first line makes a script run with bash?', ['`#!/bin/bash`', '`#bash`', '`//bin/bash`', '`!#/bin/bash`'], 0, true),
  Q('f25', 'Inside a script, which variable holds the first argument?', ['`$1`', '`$0`', '`$#`', '`$@`'], 0, true),
  Q('f26', 'What does the exit code 0 of a command mean?', ['Success', 'Failure', 'Permission denied', 'Command not found'], 0),
  Q('f27', 'Which loop is written correctly?', ['`for h in a b c; do echo $h; done`', '`for (h in a b c) echo $h`', '`foreach h a b c; echo $h`', '`for h = a b c do echo h`'], 0, true),
  Q('f28', 'Which order of layer tests is the best way to start a troubleshooting session?', ['`ip a`, `ip route`, `ping 8.8.8.8`, `nslookup example.com`', '`nslookup example.com`, `ping 8.8.8.8`, `ip route`, `ip a`', '`ping 8.8.8.8`, `nslookup example.com`, `ip a`, `ip route`', '`ip route`, `nslookup example.com`, `ip a`, `ping 8.8.8.8`'], 0, true),
  Q('f29', 'What is the safest first step before you edit `/etc/nginx/nginx.conf`?', ['Copy the file to a backup', 'Restart the server', 'Delete the old file', 'Change its owner to nobody'], 0),
  Q('f30', 'A service is running and listening, but visitors cannot connect. What do you suspect first?', ['The firewall', 'The hard disk', 'The clock', 'The keyboard layout'], 0),
];

export const midterm = {
  id: 'midterm', title: 'Midterm Exam', mc: true, pass: 70, questions: midtermQs,
  body: 'This midterm exam covers Chapters 1 to 4: Basics, Files and Text, Users and Permissions, and Processes and Resources. It has 20 multiple-choice questions, and each question has exactly one correct answer. You need at least 70 percent, which means 14 correct answers, to pass. There are no hints, but you may read the lessons again before you start. The order of the questions and answers changes on every attempt, so you cannot pass by memorizing positions. If you do not pass, you can try again as often as you like. Passing unlocks Chapter 5.',
  check: () => false,
};

export const finalExam = {
  id: 'final-exam', title: 'Final Exam', mc: true, pass: 70, questions: finalQs,
  body: 'This final exam covers all eight chapters, from the first command to troubleshooting a broken server. It has 30 multiple-choice questions, and each question has exactly one correct answer. You need at least 70 percent, which means 21 correct answers, to pass. There are no hints, but you may read the lessons again before you start. The order of the questions and answers changes on every attempt. If you do not pass, you can try again as often as you like. Passing unlocks three in-depth scenarios that test everything you have learned.',
  check: () => false,
};

/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter 5: Remote Access and Packages. Lessons teach SSH keys, remote commands, scp, the SSH config, apt and sshd hardening.
// Text uses `backticks` for code. Translations are added in i18n files by id.
import { pubKey } from './netsim.js?v=20261231094409';

const AUTH = [
  'Dec 12 08:00:02 sshd[612]: Server listening on 0.0.0.0 port 22',
  'Dec 12 09:14:31 sshd[801]: Failed password for root from 203.0.113.45 port 52114 ssh2',
  'Dec 12 09:14:35 sshd[801]: Failed password for root from 203.0.113.45 port 52118 ssh2',
  'Dec 12 09:15:02 sshd[803]: Failed password for student from 198.51.100.7 port 40022 ssh2',
  'Dec 12 09:20:07 sshd[844]: Accepted publickey for student from 192.168.1.20 port 50211',
  'Dec 12 09:41:12 sshd[912]: Failed password for admin from 203.0.113.45 port 52301 ssh2',
  'Dec 12 09:41:15 sshd[912]: Failed password for root from 203.0.113.45 port 52305 ssh2',
].join('\n') + '\n';
const home = v => '/home/' + v.user;
const keyOn = (v, h) => { const p = v.read('~/.ssh/id_ed25519.pub'); return !!p && v.sys.remote[h].keys.includes(p.trim()); };

export const lessons5 = [
  {
    id: 'c5-keygen', title: 'Passwords are not enough',
    body: 'Logging in to a remote server with a password has a serious weakness, because passwords can be guessed, stolen, or tried millions of times by a bot. SSH keys solve this by giving you a pair of files that work together: a private key that never leaves your machine, and a public key that you can share freely. The command `ssh-keygen -t ed25519` creates such a pair, where `-t` chooses the type of key and ed25519 is a modern, fast and secure choice. The keys are saved in the hidden folder `~/.ssh`, as `id_ed25519` for the private key and `id_ed25519.pub` for the public one. A server that has your public key can prove that a login really comes from the holder of the private key, without any secret crossing the network. You can print the public key with `cat ~/.ssh/id_ed25519.pub`, but you must never share the private key, which is why it is readable only by you. Real tools ask for a passphrase while creating the key, but this lab skips that question to keep things short.',
    task: 'Create a key pair with <code>ssh-keygen -t ed25519</code>, list the folder with <code>ls ~/.ssh</code>, and show the public key with <code>cat ~/.ssh/id_ed25519.pub</code>.',
    hint: 'ssh-keygen -t ed25519, then ls ~/.ssh, then cat ~/.ssh/id_ed25519.pub',
    check: v => !!v.read('~/.ssh/id_ed25519.pub') && v.ran(/^ssh-keygen/) && v.ran(/^ls\s+(-\w+\s+)?~\/\.ssh/) && v.ran(/^cat\s+~\/\.ssh\/id_ed25519\.pub/),
  },
  {
    id: 'c5-copy-id', title: 'Installing your key on a server',
    body: 'A public key does nothing until the server knows about it, so the next step is to place your public key on the machine you want to reach. On the server, the keys that are allowed to log in are listed in the file `~/.ssh/authorized_keys` of the account you log in as. The command `ssh-copy-id deploy@web01` appends your public key to that file, where `deploy` is the account name and `web01` is the name of the server. The part before the at sign is the user on the remote machine, which can differ from your local user name. A real server asks for the account password once during this step, and the lab assumes you typed it correctly. After that, logins to that account no longer need a password, because the key proves who you are. If you run the command without having created a key first, it stops with an error, so the order matters.',
    task: 'Install your public key on the server with <code>ssh-copy-id deploy@web01</code>.',
    hint: 'ssh-copy-id deploy@web01',
    check: v => keyOn(v, 'web01') && v.ran(/^ssh-copy-id\s+deploy@web01/),
  },
  {
    id: 'c5-remote', title: 'Running commands on another machine',
    body: 'Once your key is installed, `ssh deploy@web01` followed by a command runs that command on the remote machine and prints its output on your screen. For example, `ssh deploy@web01 hostname` prints the name of the server, which proves that the command ran there and not on your own machine. The same pattern works for `uptime`, `df -h`, `ls /var/www`, and `cat /var/www/notes.txt`, so you can inspect a server without opening a full session. In a real terminal, running `ssh deploy@web01` with no command opens an interactive shell on the server, but this lab only supports single commands. Pipes and redirects still run on your side, so `ssh deploy@web01 hostname > ~/host.txt` saves the remote output into a local file. This makes it easy to collect information from many servers with a short script. Always check the hostname first when you work on several similar machines, because running a command on the wrong server is a classic mistake.',
    task: 'Run <code>ssh deploy@web01 hostname</code>, then <code>ssh deploy@web01 ls /var/www</code>, then read the notes with <code>ssh deploy@web01 cat /var/www/notes.txt</code>.',
    hint: 'ssh deploy@web01 hostname, then ssh deploy@web01 ls /var/www, then ssh deploy@web01 cat /var/www/notes.txt',
    check: v => v.ran(/^ssh\s+deploy@web01\s+hostname/) && v.ran(/^ssh\s+deploy@web01\s+ls\s+\/var\/www/) && v.ran(/^ssh\s+deploy@web01\s+cat\s+\/var\/www\/notes\.txt/),
  },
  {
    id: 'c5-scp', title: 'Copying files with scp',
    body: 'Often you need to move a file between your machine and a server, and the command for that is `scp`, which stands for secure copy. It works like `cp`, except that a remote location is written as `user@host:path`, with a colon between the host and the path. To upload, put the local file first and the remote place last, as in `scp ~/projects/report.txt deploy@web01:/home/deploy/`. To download, reverse the order, as in `scp deploy@web01:/home/deploy/server-notes.txt ~/`, where `~/` means your home folder. When the destination ends with a slash or is an existing folder, the file keeps its name inside it. The transfer uses the same key as `ssh`, so no password is needed once your key is installed. After copying, confirm the result by listing the folder, for example with `ssh deploy@web01 ls /home/deploy`.',
    task: 'Upload <code>~/projects/report.txt</code> with <code>scp ~/projects/report.txt deploy@web01:/home/deploy/</code>, then download the file <code>server-notes.txt</code> from the same folder with <code>scp deploy@web01:/home/deploy/server-notes.txt ~/</code>.',
    hint: 'scp ~/projects/report.txt deploy@web01:/home/deploy/, then scp deploy@web01:/home/deploy/server-notes.txt ~/',
    check: v => v.sys.remote.web01.files['/home/deploy/report.txt'] === v.read('~/projects/report.txt') && !!v.read('~/server-notes.txt') && v.ran(/^scp\s+~\/projects\/report\.txt\s+deploy@web01:/) && v.ran(/^scp\s+deploy@web01:\S*server-notes\.txt/),
  },
  {
    id: 'c5-config', title: 'Shortcuts with the SSH config file',
    body: 'Typing a long user and host name every time is tedious, and the file `~/.ssh/config` lets you define short names instead. A block starts with a line `Host web`, followed by indented lines such as `HostName web01` and `User deploy`. After that, `ssh web hostname` means exactly the same as `ssh deploy@web01 hostname`. The same short name works with `scp` and `ssh-copy-id`, for example `scp web:/home/deploy/server-notes.txt ~/`. You can keep one block per server, so a whole fleet becomes a list of easy names. The file is plain text, so you can create it with `echo` and the redirects from Chapter 2, using `>` for the first line and `>>` to add the others. A typo in a `HostName` line is a common reason for a connection that suddenly stops working, which is worth remembering when you troubleshoot.',
    task: 'Create <code>~/.ssh/config</code> that defines the short name <code>web</code> for <code>web01</code> with the user <code>deploy</code> (build it with <code>echo</code> and redirects), then run <code>ssh web hostname</code>.',
    hint: 'echo "Host web" > ~/.ssh/config, then echo "HostName web01" >> ~/.ssh/config, then echo "User deploy" >> ~/.ssh/config, then ssh web hostname',
    check: v => { const c = v.read('~/.ssh/config') ?? ''; return /^\s*Host\s+web\s*$/m.test(c) && /^\s*HostName\s+web01\s*$/m.test(c) && /^\s*User\s+deploy\s*$/m.test(c) && v.ran(/^ssh\s+web\s+hostname/); },
  },
  {
    id: 'c5-apt', title: 'Installing software with apt',
    body: 'Software on Debian and Ubuntu comes in packages, and the tool that installs them is `apt`. Packages come from online repositories, and your machine keeps a local list of what they contain, which you refresh with `sudo apt update`. Until you run that update, the list can be empty or stale, so a package may appear missing even though it exists. Then `sudo apt install tree` downloads the package and its dependencies, and sets everything up. Installing and removing software changes the whole system, so these commands need `sudo`. After the installation, a new command is available, and `which tree` prints where it lives. Try it with `tree ~/projects`, which draws a folder as an indented tree and is great for getting an overview.',
    task: 'Refresh the lists with <code>sudo apt update</code>, install the package with <code>sudo apt install tree</code>, and try it with <code>tree ~/projects</code>.',
    hint: 'sudo apt update, then sudo apt install tree, then tree ~/projects',
    check: v => v.sys.apt.installed.includes('tree') && v.ran(/^sudo\s+apt\s+update/) && v.ran(/^sudo\s+apt\s+install\s+tree/) && v.ran(/^tree\s+~\/projects/),
  },
  {
    id: 'c5-apt-manage', title: 'Managing installed packages',
    body: 'A good administrator always knows what is installed on a server, because every extra package can bring new bugs and security holes. The command `apt list --installed` prints every installed package, and you can filter it with `grep`, for example `apt list --installed | grep nginx`. The older `dpkg -l` shows a similar table where each line starts with `ii` when the package is fully installed. To look for software you do not have yet, use `apt search` followed by a keyword, such as `apt search nmap`. When a package is no longer needed, `sudo apt remove tree` takes it away again. Removing unused software keeps the system smaller and safer, which is a basic rule of server hardening. Keep in mind that the machine only changes when you run these commands with `sudo`.',
    task: 'Find nginx with <code>apt list --installed | grep nginx</code>, find curl with <code>dpkg -l | grep curl</code>, and remove the package tree with <code>sudo apt remove tree</code>.',
    hint: 'apt list --installed | grep nginx, then dpkg -l | grep curl, then sudo apt remove tree',
    check: v => !v.sys.apt.installed.includes('tree') && v.ran(/^apt\s+list\s+--installed\s*\|\s*grep\s+nginx/) && v.ran(/^dpkg\s+-l\s*\|\s*grep\s+curl/) && v.ran(/^sudo\s+apt\s+remove\s+tree/),
  },
  {
    id: 'c5-sshd', title: 'Hardening the SSH server',
    body: 'The SSH server reads its settings from `/etc/ssh/sshd_config`, and these settings decide who may log in and how. The line `PermitRootLogin yes` lets anyone try to log in as the all-powerful root account, which is exactly what attackers do first. Setting it to `no` forces people to log in as a normal user and use `sudo`, which also leaves a clearer trail in the logs. The line `PasswordAuthentication` controls whether passwords are accepted at all, and turning it off leaves only keys, which cannot be guessed. You can change a line with `sudo sed -i \'s/PermitRootLogin yes/PermitRootLogin no/\' /etc/ssh/sshd_config`, using what you learned about `sed` in Chapter 2. The server reads this file only when it starts, so the change takes effect after `sudo systemctl restart ssh`. Be careful never to lock yourself out, so make sure key login works before you disable passwords.',
    task: 'Read the settings with <code>cat /etc/ssh/sshd_config</code>, switch off root login with <code>sudo sed -i \'s/PermitRootLogin yes/PermitRootLogin no/\' /etc/ssh/sshd_config</code>, and apply it with <code>sudo systemctl restart ssh</code>.',
    hint: 'cat /etc/ssh/sshd_config, then sudo sed -i \'s/PermitRootLogin yes/PermitRootLogin no/\' /etc/ssh/sshd_config, then sudo systemctl restart ssh',
    check: v => /^PermitRootLogin\s+no/m.test(v.sys.sshdLoaded) && v.sys.svc.ssh && v.ran(/^cat\s+\/etc\/ssh\/sshd_config/),
  },
];

export const scenarios5 = [
  {
    id: 'c5-sc-deploy', title: 'Scenario 1: First delivery',
    body: 'The web team is waiting for the quarterly report on the server web01. Your account has never connected to that machine, so there is no key and no access yet. Set up passwordless login, deliver the file into the incoming folder, and check on the server itself that it really arrived. Everything you need was covered in this chapter.',
    task: 'Deliver <code>~/projects/report.txt</code> to the folder <code>/home/deploy/incoming/</code> on web01, and then confirm with a command run on the server that the file is there. You have no key yet.',
    hint: 'ssh-keygen -t ed25519, then ssh-copy-id deploy@web01, then scp ~/projects/report.txt deploy@web01:/home/deploy/incoming/, then ssh deploy@web01 ls /home/deploy/incoming',
    setup: () => {},
    check: v => v.sys.remote.web01.files['/home/deploy/incoming/report.txt'] === v.read('~/projects/report.txt') && keyOn(v, 'web01') && v.ran(/^ssh\s+\S+\s+(ls|cat)\s+\/home\/deploy\/incoming/),
  },
  {
    id: 'c5-sc-fetch', title: 'Scenario 2: The wrong address',
    body: 'The nightly database backups live on the server db01, and you created a short name for it last month. Today that short name times out, and the manager needs the newest backup in your archive folder before noon. Three dated backups are stored on the server, and only the latest one is wanted. Compare your config with the address in `/etc/hosts`, repair the problem, and copy exactly one file.',
    task: 'Download only the newest backup from <code>/home/deploy/backups</code> on db01 into <code>~/archive</code>. The short name <code>db</code> in your SSH config is broken.',
    hint: 'cat ~/.ssh/config, cat /etc/hosts shows the real address of db01, fix the HostName line, ssh db ls /home/deploy/backups, then scp db:/home/deploy/backups/NEWEST ~/archive/',
    setup: ({ put, sys, user, write }) => {
      const h = '/home/' + user;
      put(h + '/.ssh', null, { m: '700' });
      put(h + '/.ssh/id_ed25519', '-----BEGIN OPENSSH PRIVATE KEY-----\nlab\n-----END OPENSSH PRIVATE KEY-----\n', { m: '600' });
      put(h + '/.ssh/id_ed25519.pub', pubKey(user) + '\n');
      put(h + '/.ssh/config', 'Host db\n  HostName 10.0.0.99\n  User deploy\n');
      write('/etc/hosts', '127.0.0.1 localhost\n192.168.1.1 gateway\n10.0.0.22 db01\n');
      sys.remote.db01.keys.push(pubKey(user));
    },
    check: v => v.read('~/archive/db-2026-12-10.sql') === 'dump of 2026-12-10\n' && !v.read('~/archive/db-2026-12-09.sql') && !v.read('~/archive/db-2026-12-08.sql') && /^\s*HostName\s+(10\.0\.0\.22|db01)\s*$/m.test(v.read('~/.ssh/config') ?? '') && v.ran(/^scp\s+db:/),
  },
  {
    id: 'c5-sc-harden', title: 'Scenario 3: After the break-in',
    body: 'The security team found hundreds of failed logins in the log of your server, and a few of them even tried the root account. The SSH server is still configured with its weakest defaults, and nothing watches for repeated attacks. Look at the log, find the address that failed most often, and be careful not to block a harmless user. Then lock down the SSH settings and add a tool that bans attackers automatically, while keeping the service running for your own team.',
    task: 'Lock down SSH: turn off root login and password logins in <code>/etc/ssh/sshd_config</code> and apply the change, block the IP address with the most failed logins in <code>/var/log/auth.log</code>, and install <code>fail2ban</code>. Keep ssh running.',
    hint: 'grep Failed /var/log/auth.log, then sudo sed -i on sshd_config for both settings, sudo systemctl restart ssh, sudo ufw deny from IP, sudo apt update, then sudo apt install fail2ban',
    setup: ({ put }) => { put('/var/log/auth.log', AUTH); },
    check: v => /^PermitRootLogin\s+no/m.test(v.sys.sshdLoaded) && /^PasswordAuthentication\s+no/m.test(v.sys.sshdLoaded) && v.sys.deny.includes('203.0.113.45') && !v.sys.deny.includes('198.51.100.7') && v.sys.apt.installed.includes('fail2ban') && v.sys.svc.ssh && v.sys.fw.includes('22/tcp'),
  },
];

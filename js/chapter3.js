/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter 3: Users and Permissions. Lessons teach accounts, modes, owners and sudo; scenarios combine them with Chapters 1 and 2.
// Text uses `backticks` for code and **double stars** for bold. Translations are added in i18n files by id.
export const lessons3 = [
  {
    id: 'c3-id', title: 'Who am I?',
    body: "Linux is a multi-user system, which means many people and programs can share one computer without seeing each other's private files. Every user has a name and a number called the user ID, or UID, and the system actually works with the number. The command `whoami` prints your user name, and `id` shows the whole picture: your UID, your main group, and every group you belong to. A group is a named collection of users, and it lets you give the same access to several people at once. The command `groups` prints just the group names, and `id` or `groups` followed by another user name shows that person instead. Special accounts exist for programs too, such as `www-data`, which runs the web server so that it never needs full power. Knowing exactly who you are is always the first step before troubleshooting an access problem.",
    task: 'Run <code>whoami</code>, <code>id</code>, and <code>groups</code>, then look at another account with <code>id alice</code>.',
    hint: 'whoami, then id, then groups, then id alice',
    check: v => v.ran(/^whoami/) && v.ran(/^id\s*$/) && v.ran(/^groups\s*$/) && v.ran(/^id\s+alice/),
  },
  {
    id: 'c3-accounts', title: 'Where accounts live',
    body: "Accounts are not magic, they are lines in plain text files. The file `/etc/passwd` has one line per user, with fields separated by colons: the name, an `x` placeholder, the UID, the group ID, a comment, the home folder, and the login shell. Despite its name it holds no passwords, so every user is allowed to read it. The file `/etc/group` lists the groups, with the group name, its number, and the members. The real password hashes live in `/etc/shadow`, which only the administrator can read. Because these are ordinary text files, you can already explore them with the tools from the last chapter, such as `grep` and `cut`. For example, `cut -d : -f 1 /etc/passwd` prints just the user names.",
    task: 'List only the user names with <code>cut -d : -f 1 /etc/passwd</code>, then show the groups with <code>cat /etc/group</code>.',
    hint: 'cut -d : -f 1 /etc/passwd, then cat /etc/group',
    check: v => v.ran(/^cut\s+-d\s*['"]?:['"]?\s+-f\s*1\s+\/etc\/passwd/) && v.ran(/^cat\s+\/etc\/group/),
  },
  {
    id: 'c3-ls-l', title: 'Reading ls -l',
    body: "You first used `ls -l` to check a file's mode, and now it is time to read every column. A line such as `-rw-r----- 1 root shadow 85 Dec 11 shadow` starts with ten characters. The first character is the type, where a dash means a regular file and `d` means a directory. The next nine characters are three groups of three, and they show the permissions for the owner, then the group, then everyone else. In each group `r` means read, `w` means write, `x` means execute, and a dash means that permission is missing. After the link count come the owner name and the group name, followed by the size, the date, and the file name. Add `-d` to list a folder itself instead of its contents, which is handy for checking a directory's own permissions.",
    task: 'List <code>~/scripts</code> in long format with <code>ls -l</code>, then compare it with the private file using <code>ls -l /etc/shadow</code>.',
    hint: 'ls -l ~/scripts, then ls -l /etc/shadow',
    check: v => v.ran(/^ls\s.*-\w*l.*scripts/) && v.ran(/^ls\s.*-\w*l.*shadow/),
  },
  {
    id: 'c3-chmod-sym', title: 'Changing modes with letters',
    body: "In Chapter 1 you set a mode with numbers, but chmod also understands letters, which is easier when you only want to change one thing. The letters `u`, `g`, and `o` stand for the user who owns the file, the group, and others, and `a` means all three. The operators are `+` to add a permission, `-` to remove one, and `=` to set it exactly. So `chmod u+x script.sh` gives the owner permission to execute the file, and `chmod go-w notes.txt` removes write access from the group and others. Without the execute bit a script cannot be started, and the shell answers with permission denied. After you add the bit, you run the script by typing its path, and `./backup.sh` means the file called backup.sh in the current folder. Letters leave the other permissions untouched, which makes them safer than retyping a whole number.",
    task: 'Go to <code>~/scripts</code> and try <code>./backup.sh</code>. It is refused, so add the execute permission for the owner with <code>chmod u+x backup.sh</code> and run <code>./backup.sh</code> again.',
    hint: 'cd ~/scripts, ./backup.sh, chmod u+x backup.sh, then ./backup.sh again',
    check: v => (+v.node('~/scripts/backup.sh')?.m[0] & 1) === 1 && v.ran(/^(sudo\s+)?(\.\/|\S*\/)backup\.sh/) && v.ran(/^chmod\s.*backup\.sh/),
  },
  {
    id: 'c3-chmod-num', title: 'Numbers, folders, and sensible defaults',
    body: "Each permission has a value: read is 4, write is 2, and execute is 1, and you add them up for each of the three groups. So `7` means all three, `6` means read and write, `5` means read and execute, and `0` means nothing. A mode such as `750` therefore reads as full access for the owner, read and execute for the group, and no access for everyone else. Folders use the same bits with a different meaning: read lets you list the names inside, write lets you create or delete files there, and execute lets you enter the folder at all. Without the execute bit on a folder, you cannot reach anything inside it, even if the files themselves are readable. Good defaults are `644` for ordinary files, `755` for programs and folders, and `600` or `700` for private material. The mode `777` lets everybody change the file, so it is almost always a mistake and a red flag in a security review.",
    task: 'Make <code>~/scripts/deploy.sh</code> usable by the owner and group only with <code>chmod 750</code>, and make <code>~/projects/report.txt</code> readable by the group but closed to others with <code>chmod 640</code>. Verify with <code>ls -l</code>.',
    hint: 'chmod 750 ~/scripts/deploy.sh, chmod 640 ~/projects/report.txt, ls -l ~/scripts ~/projects',
    check: v => v.node('~/scripts/deploy.sh')?.m === '750' && v.node('~/projects/report.txt')?.m === '640' && v.ran(/^ls\s.*-\w*l/),
  },
  {
    id: 'c3-sudo', title: 'Borrowing administrator power',
    body: "The administrator account is called `root`, and it can read, change, or delete anything on the system. Working as root all the time is dangerous, because one typo can destroy the machine and every program you run gets the same unlimited power. The safer habit is to work as a normal user and put `sudo` in front of a single command when it truly needs more rights. The system keeps a record of each sudo use, which gives you an audit trail that a shared root login never provides. When a command fails with permission denied, that message is not an obstacle to bypass, but a question: should this user really be able to do this? Try the command without sudo first, read the error, and add sudo only when the action is legitimate. This habit is called the principle of least privilege, and it is the heart of Linux security.",
    task: 'Try to read the private file with <code>cat /etc/shadow</code> and notice the error. Then read it as an administrator with <code>sudo cat /etc/shadow</code>.',
    hint: 'cat /etc/shadow, then sudo cat /etc/shadow',
    check: v => v.ran(/^cat\s+\/etc\/shadow/) && v.ran(/^sudo\s+cat\s+\/etc\/shadow/),
  },
  {
    id: 'c3-chown', title: 'Owners and groups of files',
    body: "Every file has exactly one owner and one group, and they decide which permission digit applies to you. If you are the owner, the first digit rules, if you belong to the file's group, the second digit does, and otherwise the third digit applies. The command `chown` changes the owner, and it needs `sudo` because giving files away would otherwise let users dodge disk quotas or hide files. You can change both at once with `sudo chown alice:www-data file`, where the part before the colon is the owner and the part after it is the group. The command `chgrp` changes only the group, and `-R` applies a change to a folder and everything inside it. A common setup is a shared folder owned by a group with mode `770`, so every member can work there and outsiders are locked out. Check your result with `ls -l`, since the owner and group columns show the change right away.",
    task: 'The web page <code>/srv/web/index.html</code> belongs to root. Look at it with <code>ls -l /srv/web</code>, then give it to yourself and the <code>www-data</code> group in one <code>sudo chown</code> command, using your own user name as the owner.',
    hint: 'ls -l /srv/web, then sudo chown YOUR_NAME:www-data /srv/web/index.html',
    check: v => v.node('/srv/web/index.html')?.o === v.user && v.node('/srv/web/index.html')?.g === 'www-data' && v.ran(/^ls\s.*-\w*l.*\/srv\/web/),
  },
  {
    id: 'c3-users', title: 'Creating users and groups',
    body: "Adding a person to a server is a routine administrator job, and it takes only a few commands. The command `sudo useradd -m dana` creates the account named dana, and the option `-m` also creates her home folder. The command `sudo groupadd support` creates a new group, and `sudo usermod -aG support dana` adds dana to it. The `-a` means append, and forgetting it replaces all her other groups, which is a classic mistake that can lock someone out. Group changes only take effect at the next login, so a person must log out and back in before they see them. You can always verify the result with `id dana` or by looking at the last line of `/etc/group`. Removing access when someone leaves the team matters just as much as granting it.",
    task: 'Create the group <code>support</code> with <code>sudo groupadd</code>, create the user <code>dana</code> with a home folder using <code>sudo useradd -m</code>, add her to the group with <code>sudo usermod -aG</code>, and confirm with <code>id dana</code>.',
    hint: 'sudo groupadd support, sudo useradd -m dana, sudo usermod -aG support dana, id dana',
    check: v => !!v.acct.users.dana && !!v.acct.groups.support?.members.includes('dana') && !!v.node('/home/dana') && v.ran(/^id\s+dana/),
  },
];

const root = { o: 'root', g: 'root' };
export const scenarios3 = [
  {
    id: 'c3-sc-locked', title: 'Scenario 1: Locked out',
    body: "A colleague left the quarterly plan in the shared folder /srv/shared, but nobody on the team can open it. The folder and the file both belong to root and are locked down tight. You are allowed to use sudo, but the team lead insists that the folder must not become writable by everyone. Fix the access so that you can enter the folder and read plan.txt without opening it to the whole world.",
    task: 'Make it possible to <code>cat /srv/shared/plan.txt</code> as yourself, without using <code>chmod 777</code> and without giving write access to others.',
    hint: 'ls -ld /srv/shared, then either sudo chown -R YOUR_NAME /srv/shared, or sudo chmod 755 on the folder and sudo chmod 644 on the file. Finish with cat /srv/shared/plan.txt',
    setup: ({ put }) => { put('/srv/shared', null, { m: '700', ...root }); put('/srv/shared/plan.txt', 'Q1 plan: migrate the mail server\n', { m: '600', ...root }); },
    check: v => v.access('/srv/shared/plan.txt', 'r') && v.access('/srv/shared', 'x') && !!v.node('/srv/shared') && !!v.node('/srv/shared/plan.txt') && (+v.node('/srv/shared').m[2] & 2) === 0 && (+v.node('/srv/shared/plan.txt').m[2] & 2) === 0 && v.ran(/^cat\s+\/srv\/shared\/plan\.txt/),
  },
  {
    id: 'c3-sc-onboard', title: 'Scenario 2: New team member',
    body: "Erin is joining the support team today and needs an account. The support group already exists and owns the ticket file /srv/support/tickets.txt, but the file is currently readable only by root. Create the account for erin with a home folder and add her to the support group. Then change the ticket file so that members of the support group can read and write it while everyone else has no access at all.",
    task: 'Create the user <code>erin</code> with a home folder, add her to the <code>support</code> group, and give <code>/srv/support/tickets.txt</code> to the group <code>support</code> with mode <code>660</code>.',
    hint: 'sudo useradd -m erin, sudo usermod -aG support erin, sudo chgrp support /srv/support/tickets.txt, sudo chmod 660 /srv/support/tickets.txt, then ls -l /srv/support',
    setup: ({ put, acct, sync }) => {
      acct.groups.support = { gid: 1500, members: [] }; sync();
      put('/srv/support', null, { m: '755', o: 'root', g: 'support' });
      put('/srv/support/tickets.txt', 'ticket 1: printer jam\nticket 2: password reset\n', { m: '600', ...root });
    },
    check: v => !!v.acct.users.erin && !!v.acct.groups.support.members.includes('erin') && !!v.node('/home/erin') && v.node('/srv/support/tickets.txt')?.g === 'support' && v.node('/srv/support/tickets.txt')?.m === '660',
  },
  {
    id: 'c3-sc-audit', title: 'Scenario 3: Who opened the door?',
    body: "A security scan found that the deployment script /srv/app/deploy.sh is writable by everyone. The audit log /var/log/audit.log records every chmod that users ran on the server. Find out which user made the script world-writable, and write that user name into a file called culprit.txt in your home folder. Then repair the script so that nobody except the owner can write to it, while the owner can still run it. Chapters 1 and 2 gave you everything you need: search, cut, redirect, and permissions.",
    task: 'Find who ran <code>chmod 777</code> on <code>/srv/app/deploy.sh</code> in <code>/var/log/audit.log</code>, save that user name in <code>~/culprit.txt</code>, and fix the script so only the owner can write to it but the owner can still run it.',
    hint: "grep 777 /var/log/audit.log | cut -d ' ' -f 4 shows the user, then echo THE_NAME > ~/culprit.txt, then sudo chmod 755 /srv/app/deploy.sh",
    setup: ({ put, write }) => {
      put('/srv/app', null, { m: '755', ...root });
      put('/srv/app/deploy.sh', 'echo Deploying app...\n', { m: '777', ...root });
      put('/srv/app/config.ini', 'mode=production\n', { m: '644', ...root });
      put('/srv/app/keys.txt', 'key=abc\n', { m: '600', ...root });
      write('/var/log/audit.log', ['Dec 12 10:02:11 alice chmod 644 /srv/app/config.ini', 'Dec 12 10:15:40 bob chmod 777 /srv/app/deploy.sh', 'Dec 12 10:20:05 alice chmod 600 /srv/app/keys.txt', 'Dec 12 11:45:19 carol chmod 755 /srv/app/start.sh'].join('\n') + '\n');
    },
    check: v => v.read('~/culprit.txt')?.trim() === 'bob' && !!v.node('/srv/app/deploy.sh') && (+v.node('/srv/app/deploy.sh').m[1] & 2) === 0 && (+v.node('/srv/app/deploy.sh').m[2] & 2) === 0 && (+v.node('/srv/app/deploy.sh').m[0] & 1) === 1,
  },
];

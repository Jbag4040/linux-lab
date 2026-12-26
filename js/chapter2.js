/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter 2: Files and Text. Lessons teach file handling and text tools; scenarios combine them with Chapter 1.
// Text uses `backticks` for code and **double stars** for bold. Translations are added in i18n files by id.
export const lessons2 = [
  {
    id: 'c2-copy-move', title: 'Copy, move, delete',
    body: "Organizing files is the daily bread of administration, and three commands cover most of it. The command `cp` copies a file, so `cp report.txt report-backup.txt` leaves the original untouched and creates a duplicate. The command `mv` moves a file to a new place, and it is also how you rename a file, because renaming is simply moving to a new name. If the destination is an existing folder, both commands put the file inside it. The command `rm` deletes files, and unlike a desktop trash can, Linux does not keep a copy you can restore. To remove a folder and everything inside it you add `-r`, which stands for recursive, and `cp -r` copies folders the same way. Because deletion is permanent, experienced administrators double-check the name before pressing Enter.",
    task: 'Your files are in <code>~/projects</code>. Copy <code>report.txt</code> to <code>report-backup.txt</code>, move <code>todo.txt</code> into the <code>~/archive</code> folder, and delete <code>report-old.txt</code>.',
    hint: 'cd ~/projects, then cp report.txt report-backup.txt, mv todo.txt ~/archive, and rm report-old.txt',
    check: v => v.node('~/projects/report-backup.txt') && v.node('~/archive/todo.txt') && !v.node('~/projects/todo.txt') && !v.node('~/projects/report-old.txt'),
  },
  {
    id: 'c2-wildcards', title: 'Wildcards',
    body: "Typing every file name gets tedious, so the shell lets you describe groups of files with wildcards. The asterisk `*` stands for any number of characters, so `*.csv` matches every file whose name ends in .csv. The question mark `?` stands for exactly one character, so `data?.csv` matches data1.csv and data2.csv but not data10.csv. The important detail is that the shell, not the command, expands the pattern before the command even runs. That means `ls *.csv` really runs `ls data1.csv data2.csv data3.csv`. Wildcards work with every command, which makes them perfect for copying or deleting many files at once. They are also dangerous, since a pattern like `rm *` deletes everything in the folder, so it is wise to run `ls` with the same pattern first to preview what will match.",
    task: 'In <code>~/projects</code>, preview the CSV files with <code>ls *.csv</code>, then copy all of them into <code>~/archive</code> with one <code>cp</code> command.',
    hint: 'cd ~/projects, then ls *.csv, then cp *.csv ~/archive',
    check: v => ['data1', 'data2', 'data3'].every(f => v.node(`~/archive/${f}.csv`)) && v.ran(/^ls\s.*\*/),
  },
  {
    id: 'c2-head-tail', title: 'Peeking inside files',
    body: "Real log files can hold thousands of lines, so you rarely want to print one in full. The command `head` shows the first lines of a file, and `tail` shows the last lines, which are usually the newest entries in a log. Both print ten lines by default, and the option `-n` lets you choose another number, for example `head -n 3 server.log`. The command `wc`, short for word count, counts what is in a file, and `wc -l` counts just the lines. Together these three commands let you size up an unfamiliar file in seconds. A quick look at the top tells you the format, a look at the bottom tells you what happened most recently, and the line count tells you how big the job is. This habit saves a lot of time before you start searching a file in more detail.",
    task: 'Using <code>~/projects/server.log</code>, show the first 3 lines with <code>head -n 3</code>, the last 2 lines with <code>tail -n 2</code>, and count its lines with <code>wc -l</code>.',
    hint: 'head -n 3 ~/projects/server.log, tail -n 2 ~/projects/server.log, wc -l ~/projects/server.log',
    check: v => v.ran(/^head\s.*server\.log/) && v.ran(/^tail\s.*server\.log/) && v.ran(/^wc\s+-l\s.*server\.log/),
  },
  {
    id: 'c2-grep', title: 'Smarter searching',
    body: "You met `grep` in the first chapter, and its options make it far more powerful. Normally grep is case sensitive, and the option `-i` ignores case so that `error`, `Error`, and `ERROR` all match. The option `-c` prints only how many lines matched instead of the lines themselves. The option `-n` adds the line number in front of each match, which helps you jump to the right place in a big file. The option `-v` inverts the search and shows the lines that do not contain the word. With `-r`, grep searches every file inside a folder, which is how you find where a setting is hidden in a configuration directory. You can combine options, and you will often use `-n` and `-i` together.",
    task: 'In <code>~/projects/server.log</code>, count the lines containing <code>ERROR</code> with <code>grep -c</code>, then list those lines with their line numbers using <code>grep -n</code>.',
    hint: 'grep -c ERROR ~/projects/server.log, then grep -n ERROR ~/projects/server.log',
    check: v => v.ran(/^grep\s+-c\s+ERROR\s+\S*server\.log/) && v.ran(/^grep\s+-n\s+ERROR\s+\S*server\.log/),
  },
  {
    id: 'c2-pipes', title: 'Pipes',
    body: "The pipe character `|` is one of the most important ideas in Linux. It takes the output of the command on its left and feeds it as the input of the command on its right. Instead of one big program that does everything, you chain small tools that each do one job well. For example, `grep ERROR server.log | wc -l` finds the error lines and then counts them, in one step and with no temporary file. You can chain as many commands as you like, and each one only sees the text produced by the one before it. Think of it as an assembly line in which every station transforms the text a little more. Once you are comfortable with pipes, most questions about a file become a short sentence of commands.",
    task: 'Use a single pipeline to count the ERROR lines in <code>~/projects/server.log</code>: <code>grep</code> for the word, then send the result to <code>wc -l</code>.',
    hint: 'grep ERROR ~/projects/server.log | wc -l',
    check: v => v.ran(/grep\s+["']?ERROR["']?\s+\S*server\.log\s*\|\s*wc\s+-l/),
  },
  {
    id: 'c2-sort-uniq', title: 'Sorting and counting',
    body: "Pipes become really powerful once you add `sort` and `uniq`. The command `sort` puts lines in alphabetical order, and `sort -n` sorts numbers by their value instead of as text, while `-r` reverses the order. The command `uniq` removes duplicate lines, but only when they sit next to each other, which is why you almost always sort first. With `uniq -c` it also counts how many times each line appeared. A pipeline such as `sort names.txt | uniq -c | sort -rn` therefore gives you a ranked list with the most common entry on top. This pattern answers questions like which address visits most often or which error is most frequent. It is one of the most useful recipes in an administrator's toolbox.",
    task: 'From <code>~/projects/names.txt</code>, build a ranked count with one pipeline: <code>sort</code> the file, count duplicates with <code>uniq -c</code>, then <code>sort -rn</code> the result.',
    hint: 'sort ~/projects/names.txt | uniq -c | sort -rn',
    check: v => v.ran(/sort\s+\S*names\.txt\s*\|\s*uniq\s+-c\s*\|\s*sort\s+-rn/),
  },
  {
    id: 'c2-find', title: 'Finding files',
    body: "When you do not know where a file lives, `find` searches the folder tree for you. You give it a starting folder and then conditions, for example `find /var/log -name \"*.log\"` lists every file under /var/log whose name ends in .log. The quotes around the pattern matter, because they stop the shell from expanding the wildcard before `find` sees it. The condition `-type f` limits results to files and `-type d` to directories. Unlike `ls`, find walks through every subfolder, so it also reveals files hidden deep in the tree. Notice that it matches names only, not contents, so it is the right tool for locating a file but not for searching inside one. Combine it with what you already know, first locating files with find and then searching them with grep.",
    task: 'Find every file whose name ends in <code>.log</code> under <code>/var/log</code> with <code>find /var/log -name "*.log"</code>.',
    hint: 'Remember the quotes around the pattern: find /var/log -name "*.log"',
    check: v => v.ran(/^find\s+\/var\/log\s+-name\s+["']?\*\.log["']?/),
  },
  {
    id: 'c2-cut-sed', title: 'Extracting and replacing text',
    body: "Many files are tables in disguise, with fields separated by spaces, commas, or tabs. The command `cut` pulls out specific columns, where `-d` sets the delimiter and `-f` picks the field number, so `cut -d ' ' -f 1 access.log` prints just the first word of every line. Combined with `sort | uniq -c`, this quickly shows how often each value in a column appears. The command `sed` is a stream editor, and its most common use is substitution in the form `sed 's/old/new/'`. Without `-i`, sed only prints the changed text and leaves the file alone, which makes it a safe way to preview an edit. With `-i`, it changes the file itself, as you did in a scenario in the first chapter. By default sed replaces the first match on each line, and adding a `g` at the end replaces every match. Together, `cut` and `sed` let you reshape text without opening an editor.",
    task: 'In <code>~/projects/access.log</code>, count how many requests each IP address made: <code>cut</code> the first column, <code>sort</code> it, and count with <code>uniq -c</code>. Then preview a replacement with <code>sed \'s/GET/FETCH/\' ~/projects/access.log</code>.',
    hint: "cut -d ' ' -f 1 ~/projects/access.log | sort | uniq -c   then   sed 's/GET/FETCH/' ~/projects/access.log",
    check: v => v.ran(/cut\s+-d\s*['"]\s?['"]\s+-f\s*1\s+\S*access\.log\s*\|\s*sort\s*\|\s*uniq\s+-c/) && v.ran(/^sed\s+['"]s\/GET\/FETCH\//),
  },
];

const FAILS = [['203.0.113.45', 7], ['198.51.100.7', 4], ['192.0.2.99', 2]];
const authLog = () => {
  const rows = [];
  FAILS.forEach(([ip, n], k) => { for (let i = 0; i < n; i++) rows.push(`Dec 11 0${9 + k}:${10 + i * 3}:${20 + i} sshd[${800 + k * 10 + i}]: Failed password for ${['root', 'admin', 'test'][i % 3]} from ${ip} port ${52000 + k * 100 + i} ssh2`); });
  rows.splice(5, 0, 'Dec 11 09:20:07 sshd[844]: Accepted publickey for student from 192.168.1.20 port 50211');
  return rows.join('\n') + '\n';
};

export const scenarios2 = [
  {
    id: 'c2-sc-cleanup', title: 'Scenario 1: Disk almost full',
    body: 'The monitoring system warns that this server\'s disk is almost full, and the cause is easy to spot: the folder /var/log/app is piling up old log files. Your manager wants the logs kept for audit purposes, but they cannot stay on this disk. Copy every .log file from /var/log/app into a new folder called backup in your home directory, and then remove the originals. Be careful, because the folder also holds app.conf, a configuration file that the application needs to start, and it must not be deleted.',
    task: 'Create <code>~/backup</code>, copy all <code>.log</code> files from <code>/var/log/app</code> into it, then delete those logs from <code>/var/log/app</code> without touching <code>app.conf</code>.',
    hint: 'mkdir ~/backup, cp /var/log/app/*.log ~/backup, rm /var/log/app/*.log (not rm /var/log/app/*), then ls both folders to verify',
    setup: ({ write }) => { for (const i of [1, 2, 3]) write(`/var/log/app/app-${i}.log`, `2026-12-0${i} app run ${i}\n`.repeat(40)); write('/var/log/app/app.conf', 'workers=4\nport=9000\n'); },
    check: v => [1, 2, 3].every(i => v.node(`~/backup/app-${i}.log`) && !v.node(`/var/log/app/app-${i}.log`)) && v.node('/var/log/app/app.conf'),
  },
  {
    id: 'c2-sc-attacker', title: 'Scenario 2: Who is attacking?',
    body: 'The security team reports a flood of failed SSH logins against this server. The failures are recorded in /var/log/auth.log, but the file is too long to read line by line. Find out which IP address is responsible for the most failed attempts, then block that single address in the firewall without disturbing any legitimate users. Build a pipeline from the tools you just learned, and remember that ufw can also deny traffic from a specific address.',
    task: 'Find the IP address with the most <code>Failed</code> logins in <code>/var/log/auth.log</code>, then block it with <code>sudo ufw deny from IP</code>.',
    hint: "grep Failed /var/log/auth.log | cut -d ' ' -f 10 | sort | uniq -c | sort -rn   (the top line is the culprit)   then   sudo ufw deny from THE_IP",
    setup: ({ write }) => write('/var/log/auth.log', authLog()),
    check: v => v.sys.deny.length === 1 && v.sys.deny[0] === '203.0.113.45',
  },
  {
    id: 'c2-sc-typo', title: 'Scenario 3: Needle in a haystack',
    body: 'Customers cannot reach the shop website, but the blog on the same server works fine. The web server is running and nothing looks wrong at first glance. The configuration is split across several files, and one of them contains a mistake that you will have to track down. Fix only the file that is wrong, because the blog must keep working on its own port. When you are done, the shop should answer on the standard web port, and the blog should still answer on port 8080.',
    task: 'Make <code>curl localhost</code> return the welcome page without breaking the blog on port 8080. Search the configuration under <code>/etc/nginx</code>, fix the wrong file, and restart the service.',
    hint: "grep -r listen /etc/nginx shows every listen line and its file. Fix the shop file with sudo sed -i 's/old/new/' FILE (ignore .bak files), then sudo systemctl restart nginx and curl localhost",
    setup: ({ sys, write }) => {
      write('/etc/nginx/nginx.conf', 'events {}\nhttp {\n    include sites/*.conf;\n}\n');
      write('/etc/nginx/sites/shop.conf', 'server {\n    listen 8081;\n    server_name shop.example.com;\n}\n');
      write('/etc/nginx/sites/shop.conf.bak', 'server {\n    listen 80;\n    server_name shop.example.com;\n}\n');
      write('/etc/nginx/sites/blog.conf', 'server {\n    listen 8080;\n    server_name blog.example.com;\n}\n');
      sys.nginxPorts = [8081, 8080];
    },
    check: v => v.sys.svc.nginx && v.sys.nginxPorts.includes(80) && v.sys.nginxPorts.includes(8080) && v.ran(/^curl\s.*localhost/),
  },
];

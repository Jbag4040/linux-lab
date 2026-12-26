/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Practice scenario translations (zh). Same order and structure as practice.js: t = title, b = story, s = stage texts, h = three hints per stage.
// Back-ticked commands are never translated.
export const ZH = {
  "pr-lost-found": {
    t: "失物招领",
    b: "财务部的 Priya 上周把预算会议记录保存在了你的 `documents` 文件夹里的某个地方，而会议五分钟后就要开始。她不记得是哪个文件夹，只记得文件名：`budget-notes.txt`。请找到这个文件，读一读内容，并保留一份方便快速取用的副本。",
    s: [
      "在 `~/documents` 中搜索文件 `budget-notes.txt`。",
      "在屏幕上读出这个文件的内容。",
      "把文件复制到 `~/archive`，原文件必须留在原处。",
    ],
    h: [
      [
        "你不必一个一个地打开文件夹。Linux 可以替你搜索整棵文件夹树。",
        "`find` 命令需要一个起始文件夹，再加上 `-name` 和文件名。",
        "`find ~/documents -name budget-notes.txt`",
      ],
      [
        "在 shell 里，把文本文件显示在屏幕上是最简单的操作之一。",
        "使用 `cat`，后面跟上刚才搜索结果显示的完整路径。",
        "`cat ~/documents/2026/q3/budget-notes.txt`",
      ],
      [
        "你要的是第二份副本，而不是把原文件搬走。",
        "`cp` 需要一个源和一个目标：`cp SOURCE DESTINATION`。",
        "`cp ~/documents/2026/q3/budget-notes.txt ~/archive/`",
      ],
    ],
  },
  "pr-script-wont-run": {
    t: "无法运行的脚本",
    b: "Marcus 写了脚本 `~/scripts/report.sh` 来打印每周的数据，但 shell 拒绝启动它。他还在同一个文件夹里放了一个存有密码的文件，而这台机器上的所有人都能读取它。请把这两个问题都解决。",
    s: [
      "尝试运行 `~/scripts/report.sh`，并阅读错误信息。",
      "让脚本的所有者拥有执行权限，然后再次运行它，它必须打印出报告。",
      "把 `~/scripts/credentials.txt` 设为私有：只有所有者可以读写（权限 600）。",
    ],
    h: [
      [
        "先重现问题，并仔细阅读系统给出的确切提示。",
        "脚本通过输入它的路径来启动。可以使用完整路径，也可以进入该文件夹后使用 `./`。",
        "`~/scripts/report.sh`",
      ],
      [
        "这个错误说明该文件还没有被标记为程序。",
        "`chmod` 用来修改权限，`u+x` 会为所有者添加执行权限。然后再次运行脚本。",
        "`chmod u+x ~/scripts/report.sh` 然后 `~/scripts/report.sh`",
      ],
      [
        "存放密码的文件不应该让其他人读取。",
        "数字权限用三位数字分别表示所有者、所属组和其他人。读是 4，写是 2。",
        "`chmod 600 ~/scripts/credentials.txt`",
      ],
    ],
  },
  "pr-sleeping-web": {
    t: "沉睡的网站服务器",
    b: "自从昨晚维护重启之后，商店网站就一直无法访问。没人知道是 Web 服务器崩溃了，还是重启后根本没有再启动。请让网站恢复运行，并确保下次重启后它也能自动回来。",
    s: [
      "检查 Web 服务器（nginx）的状态。",
      "启动 nginx。",
      "让 nginx 在开机时自动启动。",
      "证明网站能正常响应：用 `curl` 访问它。",
    ],
    h: [
      [
        "在改动任何东西之前，先问问系统这个服务现在是什么状态。",
        "查看服务用 `systemctl status NAME`，注意以 Active 开头的那一行。",
        "`systemctl status nginx`",
      ],
      [
        "服务已经停止，所以需要把它启动起来。",
        "`systemctl start NAME` 会改变运行状态。修改服务需要 `sudo`。",
        "`sudo systemctl start nginx`",
      ],
      [
        "现在正在运行，和重启后也运行，是两个不同的设置。",
        "`systemctl enable NAME` 会打开开机自动启动。",
        "`sudo systemctl enable nginx`",
      ],
      [
        "只有从访客的角度测试过，修复才算真正完成。",
        "`curl` 用来获取网页。服务器就是这台机器，所以主机名是 `localhost`。",
        "`curl localhost`",
      ],
    ],
  },
  "pr-runaway": {
    t: "失控的进程",
    b: "服务器变得很卡，访客说页面要十秒才能打开。有什么东西正在耗尽处理器。请找到它并停止它，但不要碰其他程序：邮件同步程序必须继续运行。",
    s: [
      "找出哪个进程占用的 CPU 最多。",
      "停止占用约 90% CPU 的那个进程，其他进程都保持运行。",
      "检查负载是否已经下降。",
    ],
    h: [
      [
        "Linux 可以实时显示机器正忙于哪些任务的排行。",
        "`top` 按 CPU 排序，`ps aux` 列出所有进程。留意 CPU 那一列里数值很大的一项。",
        "`top`（或 `ps aux`）",
      ],
      [
        "每个进程都有一个编号，也就是它的 PID。你需要找出罪魁祸首的 PID。",
        "`kill PID` 会请求进程退出。`pkill NAME` 则按名称完成同样的事情。",
        "`kill 4821`",
      ],
      [
        "修复之后，要去看当初暴露问题的那些数字。",
        "`uptime` 用一行显示平均负载，`top` 则再次显示排行。",
        "`uptime`",
      ],
    ],
  },
  "pr-spring-cleaning": {
    t: "大扫除",
    b: "`downloads` 文件夹乱成了一团。一个崩溃的安装程序留下了临时文件，三张发票也和其他东西混在一起。请删除临时文件，把发票整理到它们自己的文件夹里，并且不要弄丢 readme。",
    s: [
      "看看 `~/downloads` 里有什么。",
      "删除所有临时文件（以 `.tmp` 结尾的文件），不要删除其他任何东西。",
      "创建文件夹 `~/downloads/invoices`，并把三个发票文件移进去。",
    ],
    h: [
      [
        "删除任何东西之前，一定要先看一看。",
        "`ls` 用来列出文件夹的内容。把文件夹的路径交给它。",
        "`ls ~/downloads`",
      ],
      [
        "通配符可以让一条命令一次匹配很多文件。",
        "`rm` 用来删除文件，而 `*.tmp` 会匹配所有以 `.tmp` 结尾的名称。",
        "`rm ~/downloads/*.tmp`",
      ],
      [
        "先创建新文件夹，再把文件移进去。",
        "`mkdir` 创建文件夹，`mv` 移动文件。通配符 `invoice-*` 可以匹配全部三张发票。",
        "`mkdir ~/downloads/invoices` 然后 `mv ~/downloads/invoice-*.txt ~/downloads/invoices/`",
      ],
    ],
  },
  "pr-nightly-backup": {
    t: "夜间备份",
    b: "备份脚本本应每天凌晨 02:30 运行，但上周的备份不见了。有人开始设置计划任务，却留下了一行错误的配置，而且脚本本身从未被标记为可执行。请修复这个计划任务。",
    s: [
      "查看当前用户的计划任务。",
      "让 `~/scripts/backup.sh` 变为可执行。",
      "把错误的那一行替换成有效的条目，让脚本每晚 02:30 运行。请使用脚本的完整路径。",
    ],
    h: [
      [
        "先弄清楚现在到底安排了哪些任务。",
        "`crontab -l` 会列出已安排的任务。一行有效的配置在命令之前有五个时间字段。",
        "`crontab -l`",
      ],
      [
        "调度程序只能启动被允许运行的程序。",
        "`chmod +x FILE` 会添加执行权限。",
        "`chmod +x ~/scripts/backup.sh`",
      ],
      [
        "一行计划任务由五个时间字段（分钟、小时、日、月、星期）加上命令组成。调度程序不认识 `~`，所以要写完整路径。",
        "用 `echo` 写出这一行，再用 `crontab -` 加载，它会从管道中读取新的计划。变量 `$HOME` 保存着你主目录的完整路径。",
        "`echo \"30 2 * * * $HOME/scripts/backup.sh\" | crontab -`",
      ],
    ],
  },
  "pr-new-teammate": {
    t: "迎接新同事",
    b: "Jordan 周一加入设计团队，需要一个账号。设计师们共用文件夹 `/srv/designs`，但它属于 root，团队里没有人能往里面写入。请把一切设置妥当，让 Jordan 第一天就能开始工作。",
    s: [
      "创建组 `designers`。",
      "创建带主目录的用户 `jordan`，并把该用户加入组 `designers`。",
      "让组 `designers` 成为 `/srv/designs` 及其中所有内容的所属组。",
      "让该组可以读取、写入并进入这个文件夹，同时把其他人挡在外面（`/srv/designs` 的权限设为 770）。",
    ],
    h: [
      [
        "团队用组来表示，所以要先创建组。",
        "`groupadd NAME` 会创建一个组。账号相关的修改需要 `sudo`。",
        "`sudo groupadd designers`",
      ],
      [
        "这里有两件事：先创建账号，再把它加入组。Jordan 需要一个主目录。",
        "`useradd -m NAME` 会创建带主目录的用户，`usermod -aG GROUP NAME` 会把用户追加到某个组。",
        "`sudo useradd -m jordan` 然后 `sudo usermod -aG designers jordan`",
      ],
      [
        "每个文件和文件夹都有所属用户和所属组。你需要修改的是所属组。",
        "`chgrp GROUP PATH` 会修改所属组，加上 `-R` 则会包含文件夹里的所有内容。",
        "`sudo chgrp -R designers /srv/designs`",
      ],
      [
        "要在文件夹里工作，组成员需要读、写和执行权限。其他人什么权限都不需要。",
        "数字权限用三位数字分别表示所有者、所属组和其他人。用 `chmod`，所有者设 7，所属组设 7，其他人设 0。",
        "`sudo chmod 770 /srv/designs`",
      ],
    ],
  },
  "pr-needle-log": {
    t: "日志里的针",
    b: "订单系统最近一直出问题。你的经理需要在会上用到几个事实，而日志 `/var/log/shop/orders.log` 里有答案。不要一行一行地读：让 shell 来过滤，并把每个答案保存到你主目录下的一个文件里。",
    s: [
      "统计包含 `ERROR` 的行数，并把这个数字保存到 `~/error-count.txt`。",
      "把出过错的用户名保存到 `~/error-users.txt`：每个名字只出现一次，按字母顺序排序，并且不带文字 `user=`。",
      "把日志中最后一条 ERROR 行保存到 `~/last-error.txt`。",
      "找出出现次数最多的错误代码，并把那一行（可以包含次数）保存到 `~/top-code.txt`。",
    ],
    h: [
      [
        "在文件中搜索某个词和统计匹配次数，是同一个命令能完成的工作。",
        "`grep -c WORD FILE` 会输出包含该词的行数。用 `>` 把输出保存到文件里。",
        "`grep -c ERROR /var/log/shop/orders.log > ~/error-count.txt`",
      ],
      [
        "你只需要 ERROR 行，然后只取其中的一列，并且每个名字只保留一次。",
        "用 `|` 把命令串起来：`grep` 保留错误行，`cut` 选取某一列，`sort` 和 `uniq` 负责排序和去重。字段之间用空格分隔，用户是第 5 个字段。再用一次 `cut -d = -f 2` 可以去掉等号前面的文字。",
        "`grep ERROR /var/log/shop/orders.log | cut -d ' ' -f 5 | cut -d = -f 2 | sort | uniq > ~/error-users.txt`",
      ],
      [
        "最近发生的事件位于文件的末尾。",
        "先用 `grep` 过滤，再让 `tail -n 1` 只保留最后一行。",
        "`grep ERROR /var/log/shop/orders.log | tail -n 1 > ~/last-error.txt`",
      ],
      [
        "先数一数每个代码出现了多少次，再看最大的那个数字。",
        "`sort` 会把相同的行排在一起，`uniq -c` 负责计数，`sort -rn` 把最大的计数排在最前面，`head -n 1` 只保留第一行。",
        "`grep ERROR /var/log/shop/orders.log | cut -d ' ' -f 6 | sort | uniq -c | sort -rn | head -n 1 > ~/top-code.txt`",
      ],
    ],
  },
  "pr-office-ssh": {
    t: "仅限办公室的 SSH",
    b: "安全部门发现 SSH 对整个互联网开放。只有办公室网络 `192.168.1.0/24` 才能远程登录，而 80 端口上的网站必须保持公开。修改防火墙规则时不要把任何人锁在门外：先添加新规则，之后再删除旧规则。",
    s: [
      "显示当前的防火墙规则。",
      "添加一条规则，只允许来自网络 `192.168.1.0/24` 的访问 22 端口。",
      "删除允许所有来源访问 22 端口的旧规则。80 端口必须保持开放。",
      "检查最终结果。",
    ],
    h: [
      [
        "在不知道现有规则之前，你无法安全地修改规则。",
        "`ufw status` 会列出规则。在后面加上单词 `numbered`，每条规则前面就会有编号。",
        "`sudo ufw status numbered`",
      ],
      [
        "防火墙规则可以限定来源网络。",
        "基本格式是 `ufw allow from NETWORK to any port PORT`。",
        "`sudo ufw allow from 192.168.1.0/24 to any port 22`",
      ],
      [
        "删除规则所用的词和创建规则时一样，只是前面多了一个词。",
        "`ufw delete allow PORT/tcp` 会删除与之匹配的规则。",
        "`sudo ufw delete allow 22/tcp`",
      ],
      [
        "每次修改之后，都要看一看最终状态。",
        "`ufw status` 会显示所有规则。你应该只看到 80 端口和办公室那条规则。",
        "`sudo ufw status`",
      ],
    ],
  },
  "pr-port-conflict": {
    t: "端口冲突",
    b: "一次部署之后，nginx 拒绝启动，网站无法访问。另一个程序已经占用了 80 端口：那是有人手动启动后又忘掉的测试服务器。请找到它、移除它，并让真正的 Web 服务器恢复运行。",
    s: [
      "尝试启动 nginx，并阅读错误信息。",
      "找出哪个程序正在监听 80 端口。",
      "停止那个多余的测试服务器。它属于 root。",
      "再次启动 nginx，并证明网站能正常响应。",
    ],
    h: [
      [
        "先重现故障。错误信息就是你的第一条线索。",
        "用 `systemctl start` 启动服务，并留意它打印出的信息。",
        "`sudo systemctl start nginx`",
      ],
      [
        "两个程序不能使用同一个端口。找出是谁已经占用了它。",
        "`ss -tuln` 会列出所有监听中的端口，80 端口那一行还会显示程序及其 PID。",
        "`sudo ss -tuln`",
      ],
      [
        "既然知道了它是谁，就可以把它移除了。",
        "`kill PID` 会停止一个进程。属于 root 的进程需要 `sudo`。",
        "`sudo kill 5100`",
      ],
      [
        "端口现在已经空出来了，所以最初的问题应该消失了。",
        "再次启动服务，然后用 `curl` 获取页面。",
        "`sudo systemctl start nginx` 然后 `curl localhost`",
      ],
    ],
  },
  "pr-team-folder": {
    t: "团队文件夹",
    b: "Alice 和 Bob 今天开始 Alpha 项目。他们的所有文件都放在 `/srv/projects/alpha` 中，但它属于 root，所以没有人能在里面保存任何东西。请搭建一套规范的团队设置：共享组、正确的所有权和正确的权限。团队以外的人不得看到这些文件。",
    s: [
      "创建组 `alpha`，并把用户 `alice` 和 `bob` 添加到该组。",
      "让 `alpha` 成为 `/srv/projects/alpha` 及其中所有内容（包括子文件夹）的所属组。",
      "让该组可以读写文件夹中的所有内容，并且不让其他人进入（全部使用 770 权限）。",
      "用详细列表查看结果，证明所有者、组和权限都正确。",
    ],
    h: [
      [
        "团队就是一个组。先创建组，再添加成员。",
        "`groupadd` 创建组，`usermod -aG GROUP USER` 把用户添加到组中。两者都需要 `sudo`，而且每个人都要单独执行一次 `usermod`。",
        "`sudo groupadd alpha` 然后 `sudo usermod -aG alpha alice` 和 `sudo usermod -aG alpha bob`",
      ],
      [
        "文件必须属于该组，而不只是最上层的文件夹。",
        "`chgrp GROUP PATH` 修改所属组，`-R` 会遍历所有子文件夹。",
        "`sudo chgrp -R alpha /srv/projects/alpha`",
      ],
      [
        "所有者和组需要读、写和执行权限（7）。其他人什么都不需要（0）。",
        "使用 `chmod -R` 和三位数字权限，这样子文件夹和其中的文件也会一起被修改。",
        "`sudo chmod -R 770 /srv/projects/alpha`",
      ],
      [
        "最后要检查一下。详细列表会显示所有者、组和权限。",
        "`ls -l` 以详细格式输出。把文件夹给它即可。",
        "`ls -l /srv/projects/alpha`",
      ],
    ],
  },
  "pr-stubborn-process": {
    t: "顽固的进程",
    b: "服务器变得很卡。一个名为 `data-crunch` 的数据任务失控了，占用了几乎全部 CPU，而普通的 `kill` 似乎对它毫无作用。另一个程序 `report-builder` 同样很忙，但它在为财务团队做真正的工作，必须保留下来。只移除有问题的那个进程，并检查机器是否恢复正常。",
    s: [
      "找出占用 CPU 最多的进程。",
      "用普通的 `kill` 加上它的 PID（6200），礼貌地请求该进程停止。",
      "检查该进程是否仍在运行。",
      "它无视了礼貌的请求。请用信号 9 强制停止它，并且不要动 `report-builder`。",
      "确认机器的负载已经下降。",
    ],
    h: [
      [
        "查看正在运行的进程，重点看 CPU 那一列。",
        "`top` 会把最忙的进程排在最前面，`ps aux` 会列出所有进程。",
        "`top` 或 `ps aux`",
      ],
      [
        "第一次尝试总是礼貌的那种。使用 PID 列中的数字。",
        "`kill PID` 会发送普通的停止请求（SIGTERM）。对 `data-crunch` 的 PID 试一下。",
        "`kill 6200`",
      ],
      [
        "永远不要假设 kill 一定生效了。再看一遍。",
        "再次列出进程，查找名称或 PID。`pgrep` 可以按名称搜索。",
        "`ps aux | grep data-crunch`",
      ],
      [
        "有些程序会无视礼貌的请求。Linux 有一种无法被忽略的信号。",
        "`kill -9 PID` 发送 SIGKILL，内核会直接执行，不会征求程序的同意。",
        "`kill -9 6200`",
      ],
      [
        "证明修复确实起了作用。",
        "`uptime` 显示平均负载，`top` 会再次显示最忙的进程。",
        "`uptime`",
      ],
    ],
  },
  "pr-netplan-typo": {
    t: "Netplan 笔误",
    b: "一次深夜修改之后，服务器断网了：它无法访问外部世界，也无法解析域名。网络配置在 `/etc/netplan/01-net.yaml` 中，有人在网关和 DNS 服务器上输入了错误的值。路由器的正确地址是 `192.168.1.1`，它同时也负责回答 DNS 查询。",
    s: [
      "重现问题：ping `example.com` 并阅读错误信息。",
      "阅读网络配置文件。",
      "更正网关：它必须是 `192.168.1.1`。",
      "更正 `nameservers` 部分中的 DNS 服务器：它也必须是 `192.168.1.1`。",
      "应用新的网络配置。",
      "证明连接已恢复：ping `example.com`。",
    ],
    h: [
      [
        "在修改任何东西之前，先亲眼看看故障。",
        "`ping` 会发送测试数据包。加上 `-c 2` 就只发送两个。",
        "`ping -c 2 example.com`",
      ],
      [
        "这些设置保存在 `/etc/netplan` 下的一个文本文件里。",
        "用 `cat` 打印文件，看看 `gateway4` 那一行和 `nameservers` 部分。",
        "`cat /etc/netplan/01-net.yaml`",
      ],
      [
        "一行里有一个数字错了。不用打开编辑器也能替换文本。",
        "`sed -i 's/OLD/NEW/' FILE` 会在文件内部替换文本。该文件属于 root，所以需要 `sudo`。",
        "`sudo sed -i 's/192.168.1.254/192.168.1.1/' /etc/netplan/01-net.yaml`",
      ],
      [
        "DNS 服务器地址多了一位数字。",
        "再用一次同样的 `sed -i` 方法。文件中的错误值是 `192.168.1.11`。",
        "`sudo sed -i 's/192.168.1.11/192.168.1.1/' /etc/netplan/01-net.yaml`",
      ],
      [
        "在系统重新读取文件之前，编辑文件不会带来任何变化。",
        "`netplan apply` 会加载配置，并且需要 root 权限。",
        "`sudo netplan apply`",
      ],
      [
        "重复一下开头失败的那个测试。",
        "和之前相同的 `ping` 命令现在应该可以成功了。",
        "`ping -c 2 example.com`",
      ],
    ],
  },
  "pr-lock-front-door": {
    t: "锁好前门",
    b: "一次安全审计对 SSH 服务器提出了意见：root 账户可以直接登录，服务器接受密码（攻击者可以猜密码），而且 X11 转发处于开启状态，尽管没人需要它。请加固 `/etc/ssh/sshd_config`，但要像专业人士那样工作：先做备份，最后激活并验证修改。",
    s: [
      "在修改任何内容之前，先把配置文件备份为 `/etc/ssh/sshd_config.bak`。",
      "禁止 root 直接登录：设置 `PermitRootLogin no`。",
      "关闭密码登录（`PasswordAuthentication no`）和 X11 转发（`X11Forwarding no`）。",
      "重启 SSH 服务，让它加载新的设置。",
      "验证 SSH 服务已重新运行。",
    ],
    h: [
      [
        "专业人士从不在没有退路的情况下编辑重要文件。",
        "`cp SOURCE DESTINATION` 复制文件。该文件夹属于 root，所以请使用 `sudo`。",
        "`sudo cp /etc/ssh/sshd_config /etc/ssh/sshd_config.bak`",
      ],
      [
        "这个设置是文件中的一行，现在它写的是 `yes`。",
        "`sed -i 's/OLD/NEW/' FILE` 会就地替换文本。请使用 `sudo`。",
        "`sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config`",
      ],
      [
        "还有两行需要修改。大家以后必须用密钥登录。",
        "对每个设置各执行一次同样的 `sed -i` 方法。",
        "`sudo sed -i 's/PasswordAuthentication yes/PasswordAuthentication no/' /etc/ssh/sshd_config` 和 `sudo sed -i 's/X11Forwarding yes/X11Forwarding no/' /etc/ssh/sshd_config`",
      ],
      [
        "正在运行的服务只在启动时读取配置。",
        "`systemctl restart NAME` 会先停止再启动服务。SSH 服务的名称是 `ssh`。",
        "`sudo systemctl restart ssh`",
      ],
      [
        "错误的配置可能会让服务停止。事后一定要检查。",
        "`systemctl status NAME` 会显示服务是否处于活动状态。",
        "`sudo systemctl status ssh`",
      ],
    ],
  },
  "pr-fresh-server": {
    t: "新服务器检查清单",
    b: "今天早上安装了一台新的 Web 服务器。你的检查清单如下：它需要两个额外的程序（`fail2ban` 用来拦截攻击者，`htop` 用来监控机器），Web 服务器 `nginx` 已安装但处于关闭状态，而且必须在重启后自动启动，同时防火墙必须允许 443 端口上的安全网页流量。",
    s: [
      "刷新可用软件包列表。",
      "安装 `fail2ban` 和 `htop`。",
      "现在启动 `nginx`，并启用它，使其开机自启。",
      "让防火墙放行 443 端口（HTTPS）。",
      "验证你的工作：查看防火墙规则，并确认 Web 服务器有响应。",
    ],
    h: [
      [
        "全新的系统还不知道软件源里有哪些软件包。",
        "`apt update` 会下载软件包列表。安装软件需要 root 权限。",
        "`sudo apt update`",
      ],
      [
        "两个程序，一条命令。",
        "`apt install` 可以接受连续的多个软件包名称。",
        "`sudo apt install fail2ban htop`",
      ],
      [
        "这是两件不同的事：现在运行，以及下次重启后运行。",
        "`systemctl start NAME` 让服务现在运行，`systemctl enable NAME` 让它开机自启。",
        "`sudo systemctl start nginx` 然后 `sudo systemctl enable nginx`",
      ],
      [
        "凡是没有被明确允许的流量，防火墙都会拦截。",
        "`ufw allow` 接受端口和协议，例如 `443/tcp`。",
        "`sudo ufw allow 443/tcp`",
      ],
      [
        "用两条命令检查两个结果。",
        "`ufw status` 显示规则，`curl localhost` 从本地 Web 服务器获取页面。",
        "`sudo ufw status` 然后 `curl localhost`",
      ],
    ],
  },
  "pr-log-watchdog": {
    t: "日志看门狗",
    b: "应用程序把消息写入 `/var/log/app/app.log`，但错误不断堆积时没有人察觉。请做一个小小的看门狗工具：一个脚本，它接收日志文件作为参数，统计包含 `ERROR` 的行数，并通过其他程序可以检测的退出状态报告问题。然后让系统每 15 分钟运行一次。",
    s: [
      "创建脚本 `~/bin/watchdog.sh`。它把日志文件作为第一个参数，统计 `ERROR` 行数；如果有错误，就打印 `N errors found in FILE` 并以状态 1 退出，否则打印 `clean`。",
      "让脚本可执行。",
      "在 `/var/log/app/app.log` 上运行脚本，并用 `echo $?` 打印它的退出状态。它必须报告错误，且状态必须是 1。",
      "在健康的日志 `/var/log/app/clean.log` 上运行脚本并打印状态。它必须显示 `clean`，且状态必须是 0。",
      "让看门狗每 15 分钟检查一次 `/var/log/app/app.log`。"
    ],
    h: [["先想好步骤：统计匹配的行数，把数字和 0 比较，然后打印信息并带着退出状态离开。", "脚本中的第一个参数是 `$1`。`$(command)` 把命令的输出存进变量，`[ \"$n\" -gt 0 ]` 在 `if` 里比较数字，`exit 1` 以失败状态结束脚本。`echo -e` 让一条 `echo` 可以用 `\\n` 写出多行。", "`echo -e 'n=$(grep -c ERROR \"$1\")\\nif [ \"$n\" -gt 0 ]; then\\n  echo \"$n errors found in $1\"\\n  exit 1\\nfi\\necho clean' > ~/bin/watchdog.sh`"], ["在获得运行权限之前，脚本只是一个文本文件。", "`chmod +x FILE` 会添加执行权限。", "`chmod +x ~/bin/watchdog.sh`"], ["特殊变量 `$?` 保存上一条命令的退出状态。成功的命令得到 0。", "以日志的路径作为参数运行脚本，然后在下一条命令中打印 `$?`。", "`~/bin/watchdog.sh /var/log/app/app.log` 然后 `echo $?`"], ["好的工具还必须在“一切正常”的情况下测试。", "用另一个日志文件重复测试，并且紧接着再查看 `$?`。", "`~/bin/watchdog.sh /var/log/app/clean.log` 然后 `echo $?`"], ["计划行有五个时间字段。“每 15 分钟”要用分钟字段中的步长来写。", "分钟字段 `*/15` 表示每 15 分钟一次。写出脚本的完整路径和它的参数，并用 `crontab -` 载入这一行。", "`echo \"*/15 * * * * $HOME/bin/watchdog.sh /var/log/app/app.log\" | crontab -`"]],
  },
  "pr-security-report": {
    t: "安全报告",
    b: "服务器日志 `/var/log/auth.log` 显示夜里有很多次失败的 SSH 登录。安全负责人需要为她的报告提供数字，并希望封锁最严重的攻击者。请只用管道来处理日志：不要一行一行地阅读。",
    s: [
      "统计包含 `Failed password` 的行数，并把这个数字保存到 `~/failed-count.txt`。",
      "把攻击者的 IP 地址及其尝试次数保存到 `~/attackers.txt`，最严重的攻击者排在最前面。",
      "把攻击者尝试过的账户名保存到 `~/targets.txt`，每个名字只出现一次并按顺序排序。",
      "在防火墙中封锁最严重的攻击者，不要封锁其他人。",
      "显示防火墙规则，确认封锁已经生效。"
    ],
    h: [["日志中有一个词可以标识失败的登录。让 shell 来统计。", "`grep -c TEXT FILE` 统计匹配的行数。带空格的文本需要加引号。用 `>` 保存结果。", "`grep -c \"Failed password\" /var/log/auth.log > ~/failed-count.txt`"], ["只保留失败的行，剪出包含地址的那一列，然后统计每个地址出现的次数。", "按空格分割每一行时，IP 地址是第 11 个字段。`sort` 把相同的行聚在一起，`uniq -c` 统计次数，`sort -rn` 把数字最大的放在最前面。", "`grep \"Failed password\" /var/log/auth.log | cut -d ' ' -f 11 | sort | uniq -c | sort -rn > ~/attackers.txt`"], ["思路相同，只是换成同样这些行的另一列。", "账户名是第 9 个字段。用 `sort` 和 `uniq` 让每个名字只出现一次。", "`grep \"Failed password\" /var/log/auth.log | cut -d ' ' -f 9 | sort | uniq > ~/targets.txt`"], ["你自己的文件 `attackers.txt` 会告诉你是谁。", "`ufw deny from IP` 会封锁来自某个地址的所有流量。它需要 `sudo`。", "`sudo ufw deny from 203.0.113.9`"], ["最后检查最终状态。", "`ufw status` 会列出所有规则，包括拒绝规则。", "`sudo ufw status`"]],
  },
  "pr-midnight-flood": {
    t: "午夜日志泛滥",
    b: "每天早上监控系统都会尖叫说磁盘快满了，而每天都有人手动腾出空间。夜里有什么东西把磁盘填满了。请找出原因，阻止它再次发生，但不要破坏夜间备份，并清理现场。",
    s: [
      "查看整台机器的磁盘使用情况。",
      "找出 `/var/log` 下哪个文件夹最大。",
      "查看你的用户的计划任务，找出午夜运行的是什么。",
      "删除转储调试输出的任务，但保留夜间备份任务。",
      "删除巨大的文件 `/var/log/app/debug.log`，并保留正常的日志 `app.log`。",
      "再次检查磁盘，看看空闲空间恢复了。"
    ],
    h: [["先看整体情况：磁盘有多满？", "`df` 显示每个磁盘的使用情况。`-h` 以人类易读的方式打印大小。", "`df -h`"], ["磁盘满了，所以一定有某个文件夹特别大。测量一下这些文件夹。", "`du -sh PATH` 打印一个文件夹的总大小。看看 `/var/log` 里面。", "`du -sh /var/log/app`"], ["每晚在同一时间出现的问题，很像是计划任务。", "`crontab -l` 显示计划。", "`crontab -l`"], ["两行中只有一行是罪魁祸首。另一行必须保持原样。", "载入一份只包含备份那一行的新计划：用 `echo` 输出这一行，并把它送给 `crontab -`。", "`echo \"30 2 * * * /opt/tools/backup.sh\" | crontab -`"], ["失控的文件仍然在磁盘上，必须删除。小心不要删掉它旁边有用的日志。", "`rm` 删除文件。这个文件属于 root，所以需要 `sudo`。", "`sudo rm /var/log/app/debug.log`"], ["证明清理有效。", "使用与开头相同的命令。", "`df -h`"]],
  },
  "pr-weekend-backup": {
    t: "周末备份任务",
    b: "数据库转储每晚在服务器 `db01` 上生成。备份策略规定：必须有人把最新的转储拉取到这台机器上，而且不用输入密码，并且这个任务必须在每周日自动运行。`db01` 上的账户是 `deploy`。请把这一切设置好。",
    s: [
      "为自己创建一对 SSH 密钥。",
      "把你的公钥安装到 `db01` 上的用户 `deploy`。",
      "列出 `backups` 文件夹（位于 `db01` 上）中的转储文件，不要打开交互式会话。",
      "把最新的转储（日期最新的那个）复制到你的文件夹 `~/backups`。",
      "把复制命令放进可执行脚本 `~/bin/pull-backup.sh`。",
      "让脚本在每个星期日 03:00 运行。"
    ],
    h: [["无密码登录使用一对密钥，而不是密码。", "`ssh-keygen` 会创建这一对密钥。请选择现代的类型 `ed25519`。", "`ssh-keygen -t ed25519`"], ["服务器必须先知道你的公钥，才会让你进去。", "`ssh-copy-id user@host` 会把公钥复制到服务器。", "`ssh-copy-id deploy@db01`"], ["你可以向远程机器发送一条命令，并取回它的输出。", "把命令写在地址后面：`ssh user@host COMMAND`。这个文件夹叫 `backups`，位于 `deploy` 的主文件夹中。", "`ssh deploy@db01 ls backups`"], ["看看文件名中的日期。最新的转储日期最大。", "`scp user@host:REMOTE_PATH LOCAL_PATH` 把远程机器上的文件复制到你的机器。", "`scp deploy@db01:backups/db-2026-12-10.sql ~/backups/`"], ["cron 任务运行的是一个程序，所以命令必须放在可以独立运行的脚本里。", "用 `echo` 把这一行写进文件，然后用 `chmod +x` 给文件加上执行权限。", "`echo 'scp deploy@db01:backups/db-2026-12-10.sql ~/backups/' > ~/bin/pull-backup.sh` 然后 `chmod +x ~/bin/pull-backup.sh`"], ["在五个时间字段中，最后一个是星期几，星期日是 0。", "格式是 `minute hour * * weekday`，后面跟脚本的完整路径。", "`echo \"0 3 * * 0 $HOME/bin/pull-backup.sh\" | crontab -`"]],
  },
  "pr-moving-day": {
    t: "搬迁日",
    b: "公司希望网站使用 8080 端口而不是 80 端口，因为 80 端口要留给新的负载均衡器。你要迁移 nginx，处理挡路的东西，调整防火墙，并证明网站在新端口上有响应。",
    s: [
      "把 `/etc/nginx/nginx.conf` 中的端口从 80 改为 8080。",
      "重启 nginx，并看看会发生什么。",
      "找出已经在使用 8080 端口的程序并清除它。普通的 `kill` 不够用。",
      "再次启动 nginx。它必须运行在 8080 端口上。",
      "在防火墙中开放 8080 端口，并关闭 80 端口。",
      "证明网站在 8080 端口上有响应。"
    ],
    h: [["端口号写在 nginx 配置的某一行里。", "使用 `sed -i 's/OLD/NEW/' FILE`。这一行是 `listen 80;`，文件属于 root，所以要用 `sudo`。", "`sudo sed -i 's/listen 80;/listen 8080;/' /etc/nginx/nginx.conf`"], ["重启会让服务读取新配置。注意看输出的消息。", "`systemctl restart NAME` 会重启服务。", "`sudo systemctl restart nginx`"], ["别人占着新端口。找出是谁，并记下它的 PID。", "`ss -tuln` 显示谁在监听哪个端口。无视 `kill` 的程序需要 `kill -9`，属于 root 的程序也需要 `sudo`。", "`sudo ss -tuln` 然后 `sudo kill -9 5900`"], ["端口现在空出来了，所以同样的重启应该能成功。", "再运行一次重启命令。", "`sudo systemctl restart nginx`"], ["防火墙规则必须跟着迁移。", "`ufw allow PORT/tcp` 开放端口，`ufw delete allow PORT/tcp` 删除旧规则。", "`sudo ufw allow 8080/tcp` 然后 `sudo ufw delete allow 80/tcp`"], ["只有真正有响应，Web 服务器才算正常。", "`curl` 获取页面。把端口放在主机名后面，用冒号隔开。", "`curl localhost:8080`"]],
  },
  "pr-dead-hand": { t: "死手行动", b: "## 23:14 · 卡尔德山地下四十米\n\n四十年来，这座地堡只遵守一条规则：一旦地表陷入黑暗，就由机器替我们作答。这套系统名为 **PERIMETER**。它平时的工作很安静——读取雷达和卫星传感器；它最可怕的工作是：如果传感器报告遭到第一次打击，而控制室里十分钟内无人应答，PERIMETER 就会自行释放反击密钥。全体人员称之为**死手**。\n\n今晚，人都走了。暴风雪在日落时封死了道路，白班回家了，夜班始终没有到。整座山里只剩你一个管理员，你用自己的账户登录了 `perimeter-01`，并拥有 `sudo` 权限。\n\n22:51，警报板亮起红灯：五个不明物体正在逼近。22:58，监控面板熄灭。23:09，你终于明白了原因。一个自称 **ECLIPSE** 的组织从昨天起就潜伏在这台机器里。他们打开了后门，在调度器里藏下了倒计时，种下了蠕虫，锁死了存放授权密钥的保险库，还向传感器灌入了虚假数据。钟声敲响午夜的那一刻，死手将对它听到的每一个谎言深信不疑。\n\n没有电话线，没有援军，没有互联网。没有人会来。你手里只有自己的知识、`man` 手册页，以及一台仍然能连上的干净机器：姐妹服务器 `db01`。在某处昏暗的屏幕上，一部老电影正在自言自语：这是一场奇怪的游戏，唯一的赢法就是不参与。你打算证明它说错了。\n\n## 你确知的事实\n\n- **名册。** 唯一合法的账户是 `root`、你自己的账户、`alice`、`bob`、`operator` 和 `www-data`。其他任何账户都是敌对的。\n- **网络。** 只有办公网络 `192.168.1.0/24` 和堡垒主机 `10.0.0.5`（仅此一个地址）可以访问 SSH。公开网站使用 80 端口。除此之外，不得向全世界开放任何端口。\n- **计划任务。** 这里只有两个 cron 任务是合法的：每 5 分钟运行一次的 `/opt/perimeter/heartbeat.sh`，以及每天 03:00 运行的 `/opt/perimeter/rotate-logs.sh`。其他任何条目都是 ECLIPSE 的手笔。\n- **进程。** 真正的监视者只有 `perimeter-monitor`，你收工时它必须仍在运行。所有从文件夹 `/tmp/.x` 运行的东西都是蠕虫，而且蠕虫不理会温和的停止信号。\n- **姐妹服务器。** `db01` 保存着保险库唯一完好的副本。你以用户 `deploy` 的身份用 SSH 密钥登录（没有密码），副本是文件 `backups/vault-launch-codes.db`。`/var/backups/vault` 里的备份也被 ECLIPSE 加密了。\n\n## 你的怀疑\n\n- ECLIPSE 只成功登录过一次：用密码，通过一个本不该存在的账户，来自两个允许网络之外的地址。这唯一一次成功的登录就埋在 `/var/log/auth.log` 里，淹没在数百次失败的猜测之中——而叫嚣得最凶的人，未必就是真正闯进来的那个。\n- 他们的启动进程一旦被杀死，会立刻被一个看门狗复活。好好想想该按什么顺序下手。\n- 他们在一个奇怪的端口上开了网站服务器，又在另一个端口上开了远程 shell，用来向老巢通风报信。他们放宽了 SSH 服务器的限制，在你自己的 `authorized_keys` 里植入了一把密钥，还让保险库对所有人敞开。\n- 警报板上的警报，只有在两个相互独立的传感器意见一致时才是真的。它们的日志在 `/var/log/perimeter`。\n- ECLIPSE 留下的一切都是证据。将军和法庭都会索要，所以销毁之前先复制。把所有证据和你的笔记都放进 `~/incident`（请自行创建）。\n\n## 房间里的规矩\n\n- 破坏这里原本合法的东西就是失败：你删除的任何合法账户、进程、cron 任务或密钥都会算作失误。\n- 下面的目标不必按列出的顺序完成，但有些操作无法撤销：删除之前三思。\n- 机器的最终状态才是评判标准。当每个目标都被勾上，这座山就安全了。\n- 没有提示。实验室的每一条命令你都可以使用，答案就在这台机器上。\n\n山中的寂静震耳欲聋。现在是 23:14。", s: [
    "创建文件夹 `~/incident/evidence`。找出那一次来自两个允许网络之外的成功 SSH 登录，并把该地址（只写地址）写入 `~/incident/attacker-ip.txt`。",
    "用 `/var/log/perimeter` 中的传感器日志来判断警报：如果 `radar.log` 和 `satellite.log` 中的 `CONTACT` 行数相同，警报就是 `ALERT CONFIRMED`，否则就是 `FALSE ALARM`。把正确的结论（恰好是这些词）写入 `~/incident/verdict.txt`。",
    "消灭蠕虫：所有从 `/tmp/.x` 运行的进程。其他一切必须继续运行，尤其是 `perimeter-monitor`。",
    "彻底停掉 `perimeter-launchd` 及其看门狗 `perimeter-watchdog`，并让 `perimeter-monitor` 保持存活。",
    "清理计划任务：两个合法的 cron 任务保持原样，删除其余所有条目，并删除其中一个条目所指向的隐藏文件夹。",
    "把逻辑炸弹 `/opt/perimeter/launch.sh` 复制到 `~/incident/evidence/launch.sh` 作为证据保存，然后确保原文件再也无法运行（任何人都不能执行它，或者将其删除）。",
    "删除敌对账户，连同它的主目录和它的 sudo 成员身份。所有合法账户必须保留。",
    "清理你自己的 `~/.ssh/authorized_keys`：删除不属于你的密钥，保留你自己的，并让文件保持 SSH 所要求的严格权限（模式 600）。",
    "加固 `/etc/ssh/sshd_config`：禁止 root 登录、禁止密码登录、禁止空密码，同时仍然允许密钥登录。正在运行的 SSH 服务必须使用新的设置。",
    "重建防火墙：唯一对所有人开放的端口是 80，SSH（22 端口）只允许来自办公网络和堡垒地址的连接，攻击者被封禁，不留其他规则，并且 ECLIPSE 打开的远程 shell 端口上不能再有任何进程在监听。",
    "修复 nginx：删除 ECLIPSE 添加到 `/etc/nginx/nginx.conf` 中的第二个站点，重启服务使其只监听 80 端口，并证明真正的网站能够正常响应。",
    "夺回保险库。先把赎金通告从 `/srv/vault` 复制到 `~/incident/evidence/RANSOM-NOTE.txt`。然后从 `db01` 取回干净的数据库，重建 `/srv/vault`，使其中只保留文件 `launch-codes.db`，文件夹为 700 模式，文件为 600 模式，二者的所有者都是 root。",
    "在 `~/incident/report.txt` 中为指挥官撰写报告。报告必须写明攻击者的 IP 地址、敌对账户、逻辑炸弹脚本以及 ECLIPSE 打开的那两个端口。"
  ], h: [] },
};

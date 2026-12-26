/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter 6: Advanced Networking. Lessons teach port tests, traceroute, dig, curl, firewall rules, connections and netplan.
// Text uses `backticks` for code. Translations are added in i18n files by id.
const YAML_BAD = 'network:\n  version: 2\n  ethernets:\n    eth0:\n      addresses: [192.168.1.50/24]\n      gateway4: 192.168.1.254\n      nameservers:\n        addresses: [192.168.1.99]\n';
const rd = (v, p) => v.read(p) ?? '';

export const lessons6 = [
  {
    id: 'c6-nc', title: 'Is the port open?',
    body: 'Before you blame an application, check whether its port can be reached at all, because a closed port looks the same as a broken program from the outside. The command `nc -zv HOST PORT` knocks on a port and reports the result, where `-z` means only test and `-v` means be verbose. For example, `nc -zv localhost 80` asks your own machine whether something is listening on port 80. The result has three possible answers: succeeded means a program is listening, refused means the machine answered but nothing listens, and timed out means a firewall or the network swallowed the request. That difference is the most useful clue in network troubleshooting, because refused points to the service and timed out points to the firewall or the route. Testing through your own address, as in `nc -zv 192.168.1.50 80`, behaves like a visitor from the network, so the firewall rules apply, while `localhost` skips them. You can also test other machines, for example `nc -zv db01 5432` for the database port of the server db01.',
    task: 'Test the web port on your own machine with <code>nc -zv localhost 80</code>, then as a visitor with <code>nc -zv 192.168.1.50 80</code>, and finally a closed port with <code>nc -zv localhost 3306</code>.',
    hint: 'nc -zv localhost 80, then nc -zv 192.168.1.50 80, then nc -zv localhost 3306',
    check: v => v.ran(/^nc\s+-zv\s+localhost\s+80\s*$/) && v.ran(/^nc\s+-zv\s+192\.168\.1\.50\s+80\s*$/) && v.ran(/^nc\s+-zv\s+localhost\s+3306\s*$/),
  },
  {
    id: 'c6-traceroute', title: 'Following the path',
    body: 'When a connection is slow or fails, you want to know where along the way the problem is, and `traceroute` shows the path your packets take. Every line is a hop, which is one router that passes your traffic on, together with the time it needed to answer. Running `traceroute 8.8.8.8` lists first your gateway, then routers of your provider, and finally the destination. If the trace shows lines with stars like `* * *`, that hop did not answer, and a trace that dies at the first hop usually means your own route is broken. The time at each hop grows as the path gets longer, and a sudden jump points to a slow link at that place. You can also trace a machine inside your company, such as `traceroute web01`, which passes fewer routers. Compare the path with `ip route` when something looks wrong, because the first hop must be your default gateway.',
    task: 'Trace the path to the internet with <code>traceroute 8.8.8.8</code>, then to a server inside the company with <code>traceroute web01</code>, and look at your gateway with <code>ip route</code>.',
    hint: 'traceroute 8.8.8.8, then traceroute web01, then ip route',
    check: v => v.ran(/^traceroute\s+8\.8\.8\.8\s*$/) && v.ran(/^traceroute\s+web01\s*$/) && v.ran(/^ip\s+(route|r)\s*$/),
  },
  {
    id: 'c6-dig', title: 'Asking DNS properly',
    body: 'You met `nslookup` in the first chapter, but administrators more often use `dig`, which shows the complete answer from the name server. By default `dig example.com` asks for the A record, which maps a name to an IPv4 address. Other record types answer other questions: `MX` lists the mail servers, `NS` lists the name servers, and `TXT` holds free text such as email policies. You choose the type by adding it to the command, as in `dig MX example.com`. The option `+short` removes everything except the answer, so `dig +short example.com` prints just the address, which is perfect for scripts. If the answer section is empty or the status says NXDOMAIN, the name does not exist, and if the command times out, your resolver is the problem. Because DNS problems look like network problems, always test the name and the raw address separately.',
    task: 'Look up the address of example.com with <code>dig example.com</code>, find its mail servers with <code>dig MX example.com</code>, and print only the address with <code>dig +short example.com</code>.',
    hint: 'dig example.com, then dig MX example.com, then dig +short example.com',
    check: v => v.ran(/^dig\s+example\.com\s*$/) && v.ran(/^dig\s+MX\s+example\.com\s*$/) && v.ran(/^dig\s+\+short\s+example\.com\s*$/),
  },
  {
    id: 'c6-curl', title: 'Talking to web servers',
    body: 'A web server speaks HTTP, and `curl` lets you speak it by hand and see exactly what the server answers. The command `curl http://web01` fetches the page of the server web01 and prints its content. With `curl -I http://web01` you only get the headers, whose first line contains the status code. The most important codes are 200 for success, 404 for a page that does not exist, and 500 for an error inside the server. Try `curl -I http://web01/missing.html` to see a 404, which proves that the server works while only that page is absent. The command `wget http://web01/index.html` downloads the page and saves it as a file in your current folder. A status code tells you more than a browser does, which is why administrators check sites with curl first.',
    task: 'Fetch the front page with <code>curl http://web01</code>, check the headers with <code>curl -I http://web01</code>, request a missing page with <code>curl -I http://web01/missing.html</code>, and download the page with <code>wget http://web01/index.html</code>.',
    hint: 'curl http://web01, then curl -I http://web01, then curl -I http://web01/missing.html, then wget http://web01/index.html',
    check: v => v.ran(/^curl\s+http:\/\/web01\s*$/) && v.ran(/^curl\s+-I\s+http:\/\/web01\s*$/) && v.ran(/^curl\s+-I\s+http:\/\/web01\/missing\.html\s*$/) && v.ran(/^wget\s+http:\/\/web01\/index\.html\s*$/) && !!v.read('~/index.html'),
  },
  {
    id: 'c6-ufw', title: 'Firewall rules in detail',
    body: 'In the first chapter you opened a single port, but a real firewall needs rules that both allow and deny traffic. The command `sudo ufw allow 443/tcp` opens the secure web port, and `/tcp` says which protocol the rule is for. The command `sudo ufw deny 23` blocks port 23, which belongs to Telnet, an old protocol that sends passwords in clear text. The command `ufw status numbered` lists all rules with a number in front of each one, so you can see the complete picture. Rules work for incoming traffic, and a service is only reachable from outside when it is both running and allowed through the firewall. Setting a rule for a port that already has the opposite rule replaces it, so the newest decision wins. Open only what you really need, because every open port is a possible way in for an attacker.',
    task: 'Open the secure web port with <code>sudo ufw allow 443/tcp</code>, block Telnet with <code>sudo ufw deny 23</code>, and show the result with <code>ufw status numbered</code>.',
    hint: 'sudo ufw allow 443/tcp, then sudo ufw deny 23, then ufw status numbered',
    check: v => v.sys.fw.includes('443/tcp') && v.sys.fwDeny.includes('23') && v.ran(/^ufw\s+status\s+numbered/),
  },
  {
    id: 'c6-ufw-from', title: 'Allowing only some machines',
    body: 'Some services should not be open to the whole world, for example a database that only your own servers need. A firewall rule can name the source network, as in `sudo ufw allow from 10.0.0.0/24 to any port 5432`. The part `10.0.0.0/24` is a whole network written in CIDR notation, where the number after the slash says how many bits are fixed. A /24 network covers 256 addresses, which is exactly the range from 10.0.0.0 to 10.0.0.255. Rules like this give you the middle way between closed to everyone and open to everyone. To remove a rule again, repeat it after the word delete, as in `sudo ufw delete allow from 10.0.0.0/24 to any port 5432`. Always check `ufw status numbered` after a change, because a wrong rule can lock out users or leave a door open.',
    task: 'Allow the network 10.0.0.0/24 to reach port 5432 with <code>sudo ufw allow from 10.0.0.0/24 to any port 5432</code>, show the list with <code>ufw status numbered</code>, and then remove the rule with <code>sudo ufw delete allow from 10.0.0.0/24 to any port 5432</code>.',
    hint: 'sudo ufw allow from 10.0.0.0/24 to any port 5432, then ufw status numbered, then sudo ufw delete allow from 10.0.0.0/24 to any port 5432',
    check: v => v.sys.fwFrom.length === 0 && v.ran(/^sudo\s+ufw\s+allow\s+from\s+10\.0\.0\.0\/24\s+to\s+any\s+port\s+5432/) && v.ran(/^ufw\s+status\s+numbered/) && v.ran(/^sudo\s+ufw\s+delete\s+allow\s+from\s+10\.0\.0\.0\/24\s+to\s+any\s+port\s+5432/),
  },
  {
    id: 'c6-ss', title: 'Who is connected?',
    body: 'Listening ports show what a server offers, but you also need to know who is connected right now. The command `ss -tn` lists the established TCP connections, with your side in the first address column and the remote peer in the second. Each line has the form address:port, so `192.168.1.20:50211` means the machine 192.168.1.20 uses its port 50211 to talk to you. Together with the log from Chapter 1, this shows which addresses reach your SSH server at this moment. The command `sudo ss -tulpn` combines the listening list with the names of the programs that hold each port. A listening program you do not recognize, or a connection from an address you do not know, is a reason to investigate immediately. Once you have the process ID, you can stop the program with `kill`, and you can block the address with `ufw`.',
    task: 'List the connections with <code>ss -tn</code>, then see which programs hold the listening ports with <code>sudo ss -tulpn</code>.',
    hint: 'ss -tn, then sudo ss -tulpn',
    check: v => v.ran(/^ss\s+-tn\s*$/) && v.ran(/^sudo\s+ss\s+-tulpn\s*$/),
  },
  {
    id: 'c6-netplan', title: 'Network settings that survive a reboot',
    body: 'Commands like `ip route add` change the network only until the next reboot, so permanent settings live in a configuration file. On modern Ubuntu servers that file is `/etc/netplan/01-net.yaml`, written in the YAML format that uses indentation to show structure. It names the address of the machine, the default gateway, and the DNS servers it should ask. You edit it as root, for example with `sudo sed -i \'s/192.168.1.1]/1.1.1.1]/\' /etc/netplan/01-net.yaml`, which swaps the DNS server. Nothing changes until you run `sudo netplan apply`, which reads the file and configures the network accordingly. A mistake in this file can cut the machine off the network, so read the file again before you apply it. Afterwards verify the result, for example with `cat /etc/resolv.conf` and a test with `ping`.',
    task: 'Read the file with <code>cat /etc/netplan/01-net.yaml</code>, change the DNS server to 1.1.1.1 with <code>sudo sed -i \'s/192.168.1.1]/1.1.1.1]/\' /etc/netplan/01-net.yaml</code>, apply it with <code>sudo netplan apply</code>, and confirm with <code>cat /etc/resolv.conf</code>.',
    hint: 'cat /etc/netplan/01-net.yaml, then sudo sed -i \'s/192.168.1.1]/1.1.1.1]/\' /etc/netplan/01-net.yaml, then sudo netplan apply, then cat /etc/resolv.conf',
    check: v => /nameserver\s+1\.1\.1\.1/.test(rd(v, '/etc/resolv.conf')) && v.ran(/^cat\s+\/etc\/netplan\/01-net\.yaml/) && v.ran(/^sudo\s+netplan\s+apply/) && v.ran(/^cat\s+\/etc\/resolv\.conf/),
  },
];

export const scenarios6 = [
  {
    id: 'c6-sc-blocked', title: 'Scenario 1: Open for business',
    body: 'A colleague moved the web application to port 8080, but visitors from the network still cannot reach it. On the server the web service is not running, and the firewall only knows about the old ports. Test from the outside view first so that you can tell which of the two problems you are looking at. Fix both problems, but keep every other port closed.',
    task: 'Make <code>nc -zv 192.168.1.50 8080</code> succeed: start nginx and open the port in the firewall, but do not open any other port.',
    hint: 'nc -zv 192.168.1.50 8080 (refused means nothing listens, timed out means the firewall), ss -tuln, sudo systemctl start nginx, sudo ufw allow 8080/tcp, then nc -zv 192.168.1.50 8080 again',
    setup: ({ write, sys }) => { write('/etc/nginx/nginx.conf', 'server {\n    listen 8080;\n    root /var/www/html;\n}\n'); sys.svc.nginx = false; },
    check: v => v.sys.svc.nginx && v.sys.nginxPorts.includes(8080) && v.sys.fw.includes('8080/tcp') && v.sys.fw.every(p => ['22/tcp', '80/tcp', '8080/tcp'].includes(p)) && v.ran(/^nc\s+-zv\s+192\.168\.1\.50\s+8080/),
  },
  {
    id: 'c6-sc-netplan', title: 'Scenario 2: Lost after the reboot',
    body: 'After a reboot the server has lost its internet connection, and nobody changed anything on purpose. The permanent network settings come from the netplan file, and it contains two mistakes. One of them breaks the route to the outside world, and the other breaks name resolution. Find both, repair the file, apply it, and prove with tests that the internet and DNS work again.',
    task: 'Restore the connection permanently: fix the settings in <code>/etc/netplan/01-net.yaml</code>, apply them, and prove it with <code>ping 8.8.8.8</code> and <code>nslookup example.com</code>.',
    hint: 'cat /etc/netplan/01-net.yaml, ip route, cat /etc/resolv.conf, then sudo sed -i on the two wrong lines (the gateway is 192.168.1.1, and a working DNS server is 192.168.1.1 or 1.1.1.1), sudo netplan apply, ping 8.8.8.8, nslookup example.com',
    setup: ({ put, write, sys }) => { put('/etc/netplan/01-net.yaml', YAML_BAD, { m: '644', o: 'root', g: 'root' }); write('/etc/resolv.conf', 'nameserver 192.168.1.99\n'); sys.route = false; },
    check: v => v.sys.route && /nameserver\s+(192\.168\.1\.1|1\.1\.1\.1|8\.8\.8\.8)\s*$/m.test(rd(v, '/etc/resolv.conf')) && /gateway4:\s*192\.168\.1\.1\s*$/m.test(rd(v, '/etc/netplan/01-net.yaml')) && v.ran(/^ping\s.*8\.8\.8\.8/) && v.ran(/^nslookup\s+example\.com/),
  },
  {
    id: 'c6-sc-backdoor', title: 'Scenario 3: The unknown listener',
    body: 'The security team received a warning that your server talks to a stranger. Somebody opened an extra door on a high port, and a connection through it is active right now. Find out which program holds the port and who is connected to it. Remove the program, close its port, and block the stranger, but do not disturb the colleague who is working over SSH and keep the website running.',
    task: 'End the unknown listener, remove its opening in the firewall, and block the address that is connected to it. Keep ssh and nginx running and do not block <code>192.168.1.20</code>.',
    hint: 'ss -tn, sudo ss -tulpn, sudo kill PID, sudo ufw delete allow 4444/tcp, sudo ufw deny from IP, then ss -tn again',
    setup: ({ sys }) => {
      sys.extra.push({ pid: 6666, user: 'root', cpu: 0.2, mem: 0.3, cmd: 'nc -l 4444', port: 4444 });
      sys.fw.push('4444/tcp');
      sys.conns.push({ l: '192.168.1.50:4444', p: '198.51.100.99:51022' });
    },
    check: v => !v.sys.extra.some(p => p.pid === 6666) && !v.sys.fw.includes('4444/tcp') && v.sys.deny.includes('198.51.100.99') && !v.sys.deny.includes('192.168.1.20') && v.sys.svc.ssh && v.sys.svc.nginx && v.ran(/^(sudo\s+)?ss\s/),
  },
];

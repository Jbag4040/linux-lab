/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// "Fix the broken server" scenarios. setup({ sys, write }) breaks the simulated server;
// check(view) returns true once the fix is in place AND the learner has verified it.
export const scenarios = [
  {
    id: 'sc-ssh', title: 'Scenario 1: SSH is down',
    body: 'A colleague reports they cannot connect to this server over SSH. You are logged in on the console. Find the cause and restore access.',
    task: 'Diagnose the problem, fix it, then prove SSH is accepting connections with <code>nc -zv localhost 22</code>.',
    hint: 'Start with systemctl status ssh, then check which ports are listening with ss -tuln.',
    setup: ({ sys }) => { sys.svc.ssh = false; },
    check: v => v.sys.svc.ssh && v.ran(/^nc\s.*\b22\b/),
  },
  {
    id: 'sc-net', title: 'Scenario 2: No internet',
    body: 'This server cannot reach anything outside the building. Work through it layer by layer: address, gateway, then DNS. There may be more than one fault.',
    task: 'Restore connectivity so that <code>ping -c 2 example.com</code> works.',
    hint: 'Ping 192.168.1.1, then 8.8.8.8, then a name. Check ip route and cat /etc/resolv.conf. A default route is added with: sudo ip route add default via GATEWAY',
    setup: ({ sys, write }) => { sys.route = false; write('/etc/resolv.conf', 'nameserver 10.255.255.1\n'); },
    check: v => v.sys.route && /nameserver\s+(192\.168\.1\.1|8\.8\.8\.8|1\.1\.1\.1)/.test(v.read('/etc/resolv.conf')) && v.ran(/^ping\s.*example\.com/),
  },
  {
    id: 'sc-web', title: 'Scenario 3: Website unreachable',
    body: 'The website shows a connection error, yet the web service claims to be running. The symptom looks like an outage, but is the service really the problem?',
    task: 'Get <code>curl localhost</code> to return the welcome page.',
    hint: 'Compare systemctl status nginx with ss -tuln. Then read /etc/nginx/nginx.conf. Config changes only apply after a restart. To edit a file: sudo sed -i \'s/old/new/\' FILE',
    setup: ({ sys, write }) => { write('/etc/nginx/nginx.conf', 'server {\n    listen 8080;\n    root /var/www/html;\n}\n'); sys.nginxPorts = [8080]; },
    check: v => v.sys.svc.nginx && v.sys.nginxPorts.includes(80) && v.ran(/^curl\s.*localhost/),
  },
];

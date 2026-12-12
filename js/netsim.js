// Simulated networking and services: routes, DNS, ports, firewall, and systemd-style service control.
// Scenarios break things by changing `sys` or files; commands read that state to decide what to print.
const NAMES = { 'example.com': '93.184.216.34', 'google.com': '142.250.80.46' };
const DESC = { ssh: 'OpenBSD Secure Shell server', nginx: 'A high performance web server' };
const isIp = h => /^\d+\.\d+\.\d+\.\d+$/.test(h);
const isLocal = h => ['localhost', '127.0.0.1', '192.168.1.50'].includes(h);
const GOOD_DNS = /nameserver\s+(192\.168\.1\.1|8\.8\.8\.8|1\.1\.1\.1)\b/;

export function createNet({ read, write }) {
  const sys = {};
  const reset = () => Object.assign(sys, { svc: { ssh: true, nginx: true }, route: true, nginxPort: 80, fw: ['22/tcp', '80/tcp'] });
  const dnsOk = () => GOOD_DNS.test(read('/etc/resolv.conf') || '');
  const ports = () => [...(sys.svc.ssh ? [22] : []), ...(sys.svc.nginx ? [sys.nginxPort] : [])];
  const lookup = h => isIp(h) || isLocal(h) ? { ip: h } : !dnsOk() ? { err: 'Temporary failure in name resolution' } : NAMES[h] ? { ip: NAMES[h] } : { err: 'Name or service not known' };
  const reachable = ip => isLocal(ip) || ip === '192.168.1.1' || sys.route;
  const LINK = 'default via 192.168.1.1 dev eth0\n192.168.1.0/24 dev eth0 scope link src 192.168.1.50';

  const commands = {
    ip(a) {
      const s = a.join(' ');
      if (/^a(ddr)?\b/.test(s)) return '1: lo: <LOOPBACK,UP> mtu 65536\n    inet 127.0.0.1/8 scope host lo\n2: eth0: <BROADCAST,MULTICAST,UP> mtu 1500\n    inet 192.168.1.50/24 brd 192.168.1.255 scope global eth0';
      if (/^r(oute)?$/.test(s)) return sys.route ? LINK : LINK.split('\n')[1];
      if (/^r(oute)? add default via /.test(s)) { if (!/via 192\.168\.1\.1$/.test(s)) return 'Error: Nexthop has invalid gateway.'; sys.route = true; return ''; }
      return 'Try: ip a   or   ip route';
    },
    ping(a) {
      let count = 4, host;
      for (let i = 0; i < a.length; i++) { if (a[i] === '-c') count = Math.min(+a[++i] || 4, 10); else if (a[i][0] !== '-') host = a[i]; }
      if (!host) return 'ping: usage error: Destination address required';
      const r = lookup(host);
      if (r.err) return `ping: ${host}: ${r.err}`;
      if (!reachable(r.ip)) return 'ping: connect: Network is unreachable';
      const ms = r.ip === '192.168.1.1' ? 0.8 : isLocal(r.ip) ? 0.05 : 11;
      let out = `PING ${host} (${r.ip}) 56 bytes of data.\n`;
      for (let i = 1; i <= count; i++) out += `64 bytes from ${r.ip}: icmp_seq=${i} ttl=117 time=${(ms + i * 0.1).toFixed(1)} ms\n`;
      return out + `--- ${host} ping statistics ---\n${count} packets transmitted, ${count} received, 0% packet loss`;
    },
    nslookup(a) {
      if (!a[0]) return 'usage: nslookup HOST';
      const r = lookup(a[0]);
      return r.err ? (dnsOk() ? `** server can't find ${a[0]}: NXDOMAIN` : ';; connection timed out; no servers could be reached') : `Server:  192.168.1.1\n\nName:    ${a[0]}\nAddress: ${r.ip}`;
    },
    nc(a) {
      const [host, port] = a.filter(x => x[0] !== '-');
      if (!host || !port) return 'usage: nc -zv HOST PORT';
      if (!isLocal(host)) return `nc: connect to ${host} port ${port} (tcp) failed: Connection timed out`;
      return ports().includes(+port) ? `Connection to ${host} ${port} port [tcp/*] succeeded!` : `nc: connect to ${host} port ${port} (tcp) failed: Connection refused`;
    },
    curl(a) {
      const m = /^(?:https?:\/\/)?([^:/]+)(?::(\d+))?/.exec(a.filter(x => x[0] !== '-')[0] || '');
      if (!m) return 'curl: try URL, for example: curl localhost';
      const [, host, port = 80] = m;
      if (isLocal(host)) return sys.svc.nginx && sys.nginxPort === +port ? 'HTTP/1.1 200 OK\n<html><h1>Welcome to nginx!</h1></html>' : `curl: (7) Failed to connect to ${host} port ${port}: Connection refused`;
      const r = lookup(host);
      return r.err ? `curl: (6) Could not resolve host: ${host}` : sys.route ? '<html><h1>Example Domain</h1></html>' : `curl: (7) Failed to connect to ${host} port ${port}: Network is unreachable`;
    },
    ss: () => 'Netid State  Local Address:Port\n' + ports().map(p => `tcp   LISTEN 0.0.0.0:${p}`).join('\n') + '\nudp   UNCONN 127.0.0.53:53',
    systemctl(a) {
      const [verb, raw] = a, n = (raw || '').replace('.service', '');
      if (!['status', 'start', 'stop', 'restart'].includes(verb) || !n) return 'Try: systemctl status ssh';
      if (!(n in DESC)) return `Unit ${n}.service could not be found.`;
      if (verb === 'status') return sys.svc[n] ? `● ${n}.service - ${DESC[n]}\n     Active: active (running) since Fri 2026-12-11 08:00:01` : `○ ${n}.service - ${DESC[n]}\n     Active: inactive (dead)`;
      sys.svc[n] = verb !== 'stop';
      if (n === 'nginx' && verb !== 'stop') sys.nginxPort = +/listen\s+(\d+)/.exec(read('/etc/nginx/nginx.conf') || '')?.[1] || 80;
      return '';
    },
    ufw(a) {
      if (a[0] === 'status') return 'Status: active\n\nTo         Action\n' + sys.fw.map(p => `${p.padEnd(10)} ALLOW`).join('\n');
      if (a[0] === 'allow' && /^\d+$/.test(a[1])) { if (!sys.fw.includes(a[1] + '/tcp')) sys.fw.push(a[1] + '/tcp'); return 'Rule added'; }
      return 'Try: ufw status   or   ufw allow 443';
    },
    sed(a) {
      const f = a[a.length - 1], m = /^s\/(.*?)\/(.*?)\/g?$/.exec(a.find(x => x[0] === 's' && x[1] === '/') || '');
      const text = read(f);
      if (!m || text == null) return "usage: sed -i 's/old/new/' FILE";
      write(f, text.split(m[1]).join(m[2]));
      return '';
    },
  };
  return { sys, reset, commands };
}

// Simulated networking and services: routes, DNS, ports, firewall, and systemd-style service control.
// Scenarios break things by changing `sys` or files; commands read that state to decide what to print.
import { m } from './messages.js';
const NAMES = { 'example.com': '93.184.216.34', 'google.com': '142.250.80.46', web01: '10.0.0.21', db01: '10.0.0.22' };
// The public key that ssh-keygen creates for a user (the lab uses one fixed, fake key per user name).
export const pubKey = u => `ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${u}Lab ${u}@net-lab`;
const SSHD0 = 'Port 22\nPermitRootLogin yes\nPasswordAuthentication yes\nPubkeyAuthentication yes\nX11Forwarding yes\n';
const DESC = { ssh: 'OpenBSD Secure Shell server', nginx: 'A high performance web server' };
const isIp = h => /^\d+\.\d+\.\d+\.\d+$/.test(h);
const isLocal = h => ['localhost', '127.0.0.1', '192.168.1.50'].includes(h);
const GOOD_DNS = /nameserver\s+(192\.168\.1\.1|8\.8\.8\.8|1\.1\.1\.1)\b/;

export function createNet({ read, write, files }) {
  const sys = {};
  const reset = () => Object.assign(sys, { svc: { ssh: true, nginx: true }, route: true, nginxPorts: [80], deny: [], fw: ['22/tcp', '80/tcp'], extra: [], sshdLoaded: SSHD0, apt: { updated: false, installed: ['openssh-server', 'nginx', 'curl', 'coreutils', 'bash', 'vim-tiny'] }, remote: remotes(), enabled: { ssh: true, nginx: true }, cron: '',
    journal: {
      ssh: ['Dec 11 08:00:01 net-lab systemd[1]: Started OpenBSD Secure Shell server.', 'Dec 11 08:00:01 net-lab sshd[612]: Server listening on 0.0.0.0 port 22.', 'Dec 11 09:20:07 net-lab sshd[844]: Accepted publickey for student from 192.168.1.20 port 50211'],
      nginx: ['Dec 11 08:00:02 net-lab systemd[1]: Started A high performance web server.', 'Dec 11 08:00:02 net-lab nginx[701]: start worker processes', 'Dec 11 10:05:11 net-lab nginx[702]: client 10.0.0.5 GET /index.html 200'],
    } });
    const remotes = () => ({
    web01: { name: 'web01', ip: '10.0.0.21', users: ['deploy'], keys: [], ports: [22, 80], svc: { nginx: 'active', ssh: 'active' }, up: '41 days',
      dirs: ['/home/deploy/incoming', '/var/www'], files: { '/var/www/notes.txt': 'Deploy window is Friday 18:00.\nKeep the old release for one week.\n', '/var/www/index.html': '<h1>Shop</h1>\n', '/home/deploy/server-notes.txt': 'web01 notes: nightly restart at 04:00\n' } },
    db01: { name: 'db01', ip: '10.0.0.22', users: ['deploy'], keys: [], ports: [22, 5432], svc: { postgresql: 'active', ssh: 'active' }, up: '12 days',
      dirs: ['/home/deploy/backups'], files: { '/home/deploy/backups/db-2026-12-08.sql': 'dump of 2026-12-08\n', '/home/deploy/backups/db-2026-12-09.sql': 'dump of 2026-12-09\n', '/home/deploy/backups/db-2026-12-10.sql': 'dump of 2026-12-10\n' } },
  });
  const dnsOk = () => GOOD_DNS.test(read('/etc/resolv.conf') || '');
  const ports = () => [...(sys.svc.ssh ? [22] : []), ...(sys.svc.nginx ? sys.nginxPorts : []), ...sys.extra.filter(p => p.port).map(p => p.port)];
  const lookup = h => isIp(h) || isLocal(h) ? { ip: h } : !dnsOk() ? { err: 'nameFail' } : NAMES[h] ? { ip: NAMES[h] } : { err: 'nameUnknown' };
  const reachable = ip => isLocal(ip) || ip === '192.168.1.1' || sys.route;
  const LINK = 'default via 192.168.1.1 dev eth0\n192.168.1.0/24 dev eth0 scope link src 192.168.1.50';

  const commands = {
    ip(a) {
      const s = a.join(' ');
      if (/^a(ddr)?\b/.test(s)) return '1: lo: <LOOPBACK,UP> mtu 65536\n    inet 127.0.0.1/8 scope host lo\n2: eth0: <BROADCAST,MULTICAST,UP> mtu 1500\n    inet 192.168.1.50/24 brd 192.168.1.255 scope global eth0';
      if (/^r(oute)?$/.test(s)) return sys.route ? LINK : LINK.split('\n')[1];
      if (/^r(oute)? add default via /.test(s)) { if (!/via 192\.168\.1\.1$/.test(s)) return m('badGw'); sys.route = true; return ''; }
      return `${m('try')}: ip a   or   ip route`;
    },
    ping(a) {
      let count = 4, host;
      for (let i = 0; i < a.length; i++) { if (a[i] === '-c') count = Math.min(+a[++i] || 4, 10); else if (a[i][0] !== '-') host = a[i]; }
      if (!host) return `ping: ${m('needDest')}`;
      const r = lookup(host);
      if (r.err) return `ping: ${host}: ${m(r.err)}`;
      if (!reachable(r.ip)) return `ping: connect: ${m('unreach')}`;
      const ms = r.ip === '192.168.1.1' ? 0.8 : isLocal(r.ip) ? 0.05 : 11;
      let out = `PING ${host} (${r.ip}) 56 bytes of data.\n`;
      for (let i = 1; i <= count; i++) out += `64 bytes from ${r.ip}: icmp_seq=${i} ttl=117 time=${(ms + i * 0.1).toFixed(1)} ms\n`;
      return out + `--- ${host} ping statistics ---\n${count} packets transmitted, ${count} received, 0% packet loss`;
    },
    nslookup(a) {
      if (!a[0]) return `${m('usage')}: nslookup HOST`;
      const r = lookup(a[0]);
      return r.err ? (dnsOk() ? `** ${a[0]}: ${m('nxdomain')}` : `;; ${m('nsTimeout')}`) : `Server:  192.168.1.1\n\nName:    ${a[0]}\nAddress: ${r.ip}`;
    },
    nc(a) {
      const [host, port] = a.filter(x => x[0] !== '-');
      if (!host || !port) return `${m('usage')}: nc -zv HOST PORT`;
      if (!isLocal(host)) return `nc: ${host} ${port}: ${m('ncTimeout')}`;
      return ports().includes(+port) ? m('ncOk', host, port) : `nc: ${host} ${port}: ${m('refused')}`;
    },
    curl(a) {
      const u = /^(?:https?:\/\/)?([^:/]+)(?::(\d+))?/.exec(a.filter(x => x[0] !== '-')[0] || '');
      if (!u) return `curl: ${m('try')}: curl localhost`;
      const [, host, port = 80] = u;
      if (isLocal(host)) return sys.svc.nginx && sys.nginxPorts.includes(+port) ? 'HTTP/1.1 200 OK\n<html><h1>Welcome to nginx!</h1></html>' : `curl: (7) ${host}:${port}: ${m('refused')}`;
      const r = lookup(host);
      return r.err ? `curl: (6) ${m('resolve')}: ${host}` : sys.route ? '<html><h1>Example Domain</h1></html>' : `curl: (7) ${host}:${port}: ${m('unreach')}`;
    },
    ss: () => 'Netid State  Local Address:Port\n' + ports().map(p => { const x = sys.extra.find(e => e.port === p); return `tcp   LISTEN 0.0.0.0:${p}` + (x ? `  users:(("${x.cmd.split(' ')[0]}",pid=${x.pid}))` : ''); }).join('\n') + '\nudp   UNCONN 127.0.0.53:53',
    systemctl(a) {
      const [verb, raw] = a, n = (raw || '').replace('.service', '');
      if (!['status', 'start', 'stop', 'restart', 'enable', 'disable', 'is-active', 'is-enabled'].includes(verb) || !n) return `${m('try')}: systemctl status ssh`;
      if (!(n in DESC)) return m('noUnit', n);
      const log = t => sys.journal[n].push(`Dec 11 11:${String(sys.journal[n].length % 60).padStart(2, '0')}:00 net-lab ${n}[${n === 'ssh' ? 612 : 701}]: ${t}`);
      if (verb === 'status') return `${sys.svc[n] ? '●' : '○'} ${n}.service - ${DESC[n]}\n     Loaded: loaded (/lib/systemd/system/${n}.service; ${sys.enabled[n] ? 'enabled' : 'disabled'})\n     Active: ${sys.svc[n] ? 'active (running) since Fri 2026-12-11 08:00:01' : 'inactive (dead)'}`;
      if (verb === 'is-active') return sys.svc[n] ? 'active' : 'inactive';
      if (verb === 'is-enabled') return sys.enabled[n] ? 'enabled' : 'disabled';
      if (verb === 'enable' || verb === 'disable') { sys.enabled[n] = verb === 'enable'; return ''; }
      sys.svc[n] = verb !== 'stop';
      if (n === 'ssh' && verb !== 'stop') sys.sshdLoaded = read('/etc/ssh/sshd_config') ?? '';
      if (n === 'nginx' && verb !== 'stop') {
        sys.nginxPorts = files('/etc/nginx').filter(f => /\.conf$/.test(f)).flatMap(f => [...(read(f) || '').matchAll(/listen\s+(\d+)/g)].map(x => +x[1]));
        const clash = sys.extra.find(p => p.port && sys.nginxPorts.includes(p.port));
        if (clash) { sys.svc.nginx = false; log(`bind() to 0.0.0.0:${clash.port} failed (98: Address already in use)`); log('Failed to start A high performance web server.'); return m('jobFailed', n); }
      }
      log(verb === 'stop' ? `Stopped ${DESC[n]}.` : `Started ${DESC[n]}.`);
      return '';
    },
    ufw(a) {
      if (a[0] === 'status') return 'Status: active\n\nTo         Action\n' + sys.fw.map(p => `${p.padEnd(10)} ALLOW`).join('\n') + sys.deny.map(ip => `\nAnywhere   DENY       ${ip}`).join('');
      if (a[0] === 'deny' && a[1] === 'from' && /^\d+\.\d+\.\d+\.\d+$/.test(a[2])) { if (!sys.deny.includes(a[2])) sys.deny.push(a[2]); return m('ruleAdded'); }
      if (a[0] === 'allow' && /^\d+$/.test(a[1])) { if (!sys.fw.includes(a[1] + '/tcp')) sys.fw.push(a[1] + '/tcp'); return m('ruleAdded'); }
      return `${m('try')}: ufw status   or   ufw allow 443`;
    },
  };
  return { sys, reset, commands };
}

/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Shared helpers for the Server Administration course (srv-*.js).
// lesson(): starts on a prepared server (`prep`), so it can be opened or reloaded at any time. scenario(): something is broken.
// `solution` is the reference solution; the hint is made from it, and tests/server.test.mjs replays it.
const hintOf = cmds => cmds.map(c => `\`${c}\``).join(' → ');
// The second hint level only names the tools: 'aws ec2 create-vpc', 'terraform plan', 'sudo sed'.
const stepOf = c => { const w = c.split(/\s+/), n = { aws: 3, docker: 2, terraform: 2, kubectl: 2, git: 2, systemctl: 2, ufw: 2, virsh: 2, ssh: 1, apt: 2, restic: 1 }, su = w[0] === 'sudo' ? 1 : 0; const o = [w[su]]; for (let i = su + 1; o.length < (n[w[su]] ?? 1) && /^[a-z][\w-]*$/.test(w[i] ?? ''); i++) o.push(w[i]); return (su ? 'sudo ' : '') + o.join(' '); };
const stepsOf = cmds => [...new Set(cmds.map(stepOf))];
export const lesson = (id, title, body, task, solution, check, setup = () => {}) => ({ id, title, body, task, hint: hintOf(solution), steps: stepsOf(solution), solution, prep: true, setup, check });
export const scenario = (id, title, body, goal, solution, setup) => ({ id, title, body, hint: hintOf(solution), steps: stepsOf(solution), solution, setup, ...(Array.isArray(goal) ? { tasks: goal, check: v => goal.every(t => t.check(v)) } : goal) });
export const reading = (id, title, ...body) => ({ id, reading: true, title, body: body.join('\n\n'), check: () => false });
export const src = (v, p) => v.read(p) ?? '';
export const isExec = (v, p) => (+(v.node(p)?.m[0] ?? 0) & 1) === 1;
export const body = (v, url) => v.exec(`curl -s ${url}`).out;
export const labels = (v, p, ks) => ks.every(k => new RegExp(`^${k}:\\s*\\S`, 'mi').test(src(v, p)));
export const KEYGEN = 'ssh-keygen -t ed25519';
export const UNIT = ['sudo cp ~/deploy/shop.service /etc/systemd/system/shop.service', 'sudo systemctl daemon-reload', 'sudo systemctl enable --now shop'];
export const SITE = ['sudo cp ~/deploy/shop.conf /etc/nginx/sites-available/shop.conf', 'sudo ln -s /etc/nginx/sites-available/shop.conf /etc/nginx/sites-enabled/shop.conf', 'sudo systemctl reload nginx'];
export const TLS = ['sudo ufw allow 443/tcp', 'sudo apt update', 'sudo apt install certbot python3-certbot-nginx', 'sudo certbot --nginx -d shop.example.com'];
// Setup helper: creates the learner's key and installs it on the named machines, private ones included.
export const trust = ({ sh, sys }, ...hosts) => { sh(KEYGEN); const k = sh.read('~/.ssh/id_ed25519.pub').trim(); for (const h of hosts) sys.remote[h].keys.push(k); };

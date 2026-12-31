/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The artwork of the lessons: technical plates, drawn in fine lines from the subject itself. A filesystem is a radial
// tree, address space is a Hilbert curve, keys are the line engraving of a banknote, logs are columns of log lines.
// Everything is computed on a canvas from the id of the lesson, so there is nothing to download, every lesson has its
// own plate, and it looks the same on every visit. js/art-map.js says which subject belongs to which lesson.
const TAU = Math.PI * 2;
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
export const mix = (a, b, t) => { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
export const seeded = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ h >>> 15, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; };

// Inks: [paper top, paper bottom, line, second color] for the light theme, then the same for the dark one
export const INKS = {
  petrol: [['#EAF1F3', '#D3E1E6', '#123F52', '#B4530F'], ['#0C2430', '#07161F', '#A9D3DE', '#F0A04B']],
  slate: [['#ECEFF4', '#D5DCE7', '#24385C', '#A8451F'], ['#121D33', '#0A1120', '#B3C5E8', '#F2A065']],
  moss: [['#EEF2EC', '#D9E3D6', '#24493A', '#A35A08'], ['#10271F', '#081610', '#B2D6C2', '#EBB04E']],
  plum: [['#F2EEF3', '#E2D8E6', '#4A2C57', '#A6521A'], ['#24152E', '#130A19', '#D5BDE2', '#F0A968']],
  oxide: [['#F4EFEC', '#E8DAD3', '#5B2A20', '#0F6072'], ['#2C1612', '#170A08', '#E9C4B6', '#6FC7D6']],
  ochre: [['#F3F1E9', '#E5DFCB', '#4B3F17', '#14617A'], ['#272110', '#141107', '#E2D3A0', '#79C4DB']],
  steel: [['#EEF0F1', '#D9DEE1', '#2B3A42', '#B0480F'], ['#182127', '#0C1216', '#C2CFD6', '#F09A55']],
};

// ---- small tools. k.l = line, k.a = path with alpha and width; all sizes are in units of the plate
const kit = (g, w, h, ink, r, weight) => {
  const u = Math.min(w, h * 1.5) / 1000, k = { g, w, h, u, r, ink, hot: ink[3], line: ink[2], paper: ink[1] };
  k.path = (f, a = 1, lw = 1, c = ink[2]) => { g.globalAlpha = a; g.lineWidth = lw * u * 1.6 * weight; g.strokeStyle = c; g.beginPath(); f(g); g.stroke(); };
  k.fill = (f, a = 1, c = ink[2]) => { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); f(g); g.fill(); };
  k.dot = (x, y, s, a = 1, c) => k.fill(() => g.arc(x, y, s * u * Math.sqrt(weight), 0, TAU), a, c);
  k.ring = (x, y, s, a = 1, lw = 1, c) => k.path(() => g.arc(x, y, s * u, 0, TAU), a, lw, c);
  k.text = (t, x, y, s, a = 1, c = ink[2]) => { g.globalAlpha = a; g.fillStyle = c; g.font = `${s * u}px "Atkinson Mono",ui-monospace,Menlo,Consolas,monospace`; g.fillText(t, x, y); };
  return k;
};
// smooth noise, for contours and flows
const noise = r => { const T = Array.from({ length: 1024 }, r), at = (i, j) => T[(Math.imul(i, 73) + Math.imul(j, 151) & 1023)], s = t => t * t * (3 - 2 * t); return (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = s(x - i), b = s(y - j); return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b; }; };
const curve = (g, p) => { g.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) g.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); g.lineTo(...p.at(-1)); };
const LOG = ['sshd[%]: Failed password for root from 203.0.113.% port %', 'systemd[1]: Started nginx.service - A high performance web server', 'kernel: [%.%] eth0: link becomes ready', 'nginx: 10.0.0.% - - "GET /index.html HTTP/1.1" 200 %', 'cron[%]: (root) CMD (/usr/local/bin/backup.sh)', 'sshd[%]: Accepted publickey for deploy from 10.0.0.% port %', 'ufw: [UFW BLOCK] IN=eth0 SRC=198.51.100.% DPT=%', 'systemd[1]: Reloaded sshd.service - OpenBSD Secure Shell server', 'postfix/smtpd[%]: connect from unknown[192.0.2.%]', 'sudo: ana : TTY=pts/% ; COMMAND=/usr/bin/systemctl restart nginx'];

export const PLATES = {
  // a filesystem: directories radiate from the root, one path is followed to its file
  tree({ g, w, h, u, r, path, dot, ring, hot }, o = {}) {
    const cx = w * (o.x ?? .5), cy = h * (o.y ?? .5), R = Math.max(w, h) * .56, depth = 6, goal = r(); let lit = null;
    const grow = (a0, a1, d, x, y, trail) => { const n = d === 0 ? 9 : 2 + Math.floor(r() * 3.2), span = (a1 - a0) / n; for (let i = 0; i < n; i++) { const a = a0 + span * (i + .5), q = R * ((d + 1) / depth) ** .86, X = cx + Math.cos(a) * q, Y = cy + Math.sin(a) * q * .8, m = R * ((d + .5) / depth) ** .86; const seg = [x, y, cx + Math.cos((a0 + a1) / 2) * m, cy + Math.sin((a0 + a1) / 2) * m * .8, cx + Math.cos(a) * m, cy + Math.sin(a) * m * .8, X, Y], t = [...trail, seg]; path(() => { g.moveTo(x, y); g.bezierCurveTo(...seg.slice(2)); }, .62 - d * .075, 1.5 - d * .19); if (d < depth - 1 && r() < .93 - d * .1) grow(a - span / 2, a + span / 2, d + 1, X, Y, t); else { dot(X, Y, 2.6, .75); if (!lit || Math.abs(r() - goal) < .012) if (X > w * .12 && X < w * .88 && Y > h * .1 && Y < h * .9 && d > 1) lit = t; } } };
    grow(-Math.PI, Math.PI, 0, cx, cy, []);
    for (let i = 1; i <= depth; i++) path(() => g.ellipse(cx, cy, R * (i / depth) ** .86, R * (i / depth) ** .86 * .8, 0, 0, TAU), .1, .7);
    for (const s of lit ?? []) { path(() => { g.moveTo(s[0], s[1]); g.bezierCurveTo(...s.slice(2)); }, 1, 3, hot); dot(s[6], s[7], 5, 1, hot); } dot(cx, cy, 9, 1, hot); ring(cx, cy, 17, .9, 1.4, hot);
  },
  // address space folded into a Hilbert curve, with the ranges that are in use
  hilbert({ g, w, h, r, path, fill, hot, line }) {
    const n = 64, s = Math.max(w, h) / 58, ox = w / 2 - n * s / 2, oy = h / 2 - n * s / 2, p = i => { let x = 0, y = 0, t = i; for (let q = 1; q < n; q *= 2) { const a = 1 & t / 2, b = 1 & (t ^ a); if (!b) { if (a) { x = q - 1 - x; y = q - 1 - y; } [x, y] = [y, x]; } x += q * a; y += q * b; t = Math.floor(t / 4); } return [ox + (x + .5) * s, oy + (y + .5) * s]; };
    const N = n * n; for (let b = 0; b < 40; b++) { const len = 4 ** (1 + Math.floor(r() * 3)), st = Math.floor(r() * N / len) * len; const c = r() < .22; for (let i = st; i < st + len; i++) { const q = p(i); fill(() => g.rect(q[0] - s / 2, q[1] - s / 2, s + .5, s + .5), c ? .2 : .1, c ? hot : line); } }
    path(() => { g.moveTo(...p(0)); for (let i = 1; i < N; i++) g.lineTo(...p(i)); }, .62, 1.1);
    const st = Math.floor(N * (.4 + r() * .1)); path(() => { g.moveTo(...p(st)); for (let i = 1; i < 150; i++) g.lineTo(...p(st + i)); }, 1, 2.8, hot);
  },
  // streams that pass through a row of narrow stages and come out in another order
  flow({ g, w, h, r, path, hot, fill }, o = {}) {
    const N = 190, st = (o.stages ?? 3) + 2, pos = Array.from({ length: st }, () => Array.from({ length: N }, (_, i) => i).map(i => [i, r()]).sort((a, b) => a[1] - b[1]).map(x => x[0])), sq = Array.from({ length: st }, (_, k) => k === 0 || k === st - 1 ? .94 : .16 + r() * .3), sh = Array.from({ length: st }, (_, k) => k % (st - 1) ? (r() - .5) * .3 : 0);
    const y = (k, i) => h * (.5 + sh[k]) + (pos[k][i] / N - .5) * h * sq[k], x = k => -w * .02 + k / (st - 1) * w * 1.04;
    for (let i = 0; i < N; i++) { const c = i % 17 === 3; path(() => { g.moveTo(x(0), y(0, i)); for (let k = 1; k < st; k++) { const a = x(k - 1), b = x(k), m = (b - a) * .46; g.bezierCurveTo(a + m, y(k - 1, i), b - m, y(k, i), b, y(k, i)); } }, c ? .95 : .3, c ? 1.7 : .9, c ? hot : undefined); }
    for (let k = 1; k < st - 1; k++) fill(() => g.rect(x(k) - w * .002, h * (.5 + sh[k]) - h * sq[k] * .56, w * .004, h * sq[k] * 1.12), .95);
  },
  // traffic meets a barrier: almost everything ends there, and a few streams pass through the opening
  barrier({ g, w, h, u, r, path, fill, hot, dot }, o = {}) {
    const X = w * (o.x ?? .54), gaps = Array.from({ length: o.gaps ?? 2 }, (_, i, a) => h * (.24 + .52 * ((i + .5 + (r() - .5) * .5) / (o.gaps ?? 2)))), gw = h * .03, nz = noise(r);
    for (let i = 0; i < 150; i++) { const y0 = (i + .5) / 150 * h * 1.04 - h * .02, gp = gaps.reduce((a, b) => Math.abs(b - y0) < Math.abs(a - y0) ? b : a), near = Math.abs(gp - y0) < h * .055, p = []; const end = near ? gp + (y0 - gp) * .26 : y0 + (nz(i * .2, 1) - .5) * h * .08; for (let t = 0; t <= 1.001; t += .04) p.push([t * (X - u * 7), y0 + (end - y0) * t ** 3 + (nz(t * 5, i * .09) - .5) * h * .05 * Math.sin(t * Math.PI)]); path(() => curve(g, p), near ? .9 : .34, near ? 1.4 : .9, near ? hot : undefined); if (!near) dot(X - u * 7, p.at(-1)[1], 2.2, .8); else { const q = []; for (let t = 0; t <= 1.001; t += .05) q.push([X - u * 7 + t * (w - X + 40), end + (y0 - gp) * t ** 1.6 * 2.6 + (nz(t * 4 + 9, i * .09) - .5) * h * .05 * t]); path(() => curve(g, q), .85, 1.3, hot); } }
    let y = -10; for (const gp of [...gaps, h + 99]) { fill(() => g.rect(X - u * 5, y, u * 10, Math.max(0, gp - gw - y)), 1); y = gp + gw; }
    for (let i = 1; i < 26; i++) path(() => { g.moveTo(X + i * u * 7, 0); g.lineTo(X + i * u * 7, h); }, .2 * (1 - i / 26), .8);
  },
  // signals that spread from their sources and overlap
  waves({ g, w, h, u, r, path, dot, hot }, o = {}) {
    const c = [[w * (.3 + r() * .08), h * (.42 + r() * .2)], [w * (.66 + r() * .1), h * (.38 + r() * .26)]].slice(0, o.one ? 1 : 2); c.forEach(([x, y], j) => { for (let i = 1; i < 84; i++) { const a = r() * TAU, gap = r() < .35 ? r() * 1.2 : 0; path(() => g.arc(x, y, i * 13.5 * u * (1 + j * .12), a, a + TAU - gap), Math.max(.07, .72 - i * .0085), i % 9 ? .9 : 1.7, i % 9 ? undefined : hot); } dot(x, y, 7, 1, hot); });
    if (c[1]) path(() => { g.moveTo(...c[0]); g.lineTo(...c[1]); }, .9, 1.6, hot);
  },
  // the sectors of a disk, used and free
  platter({ g, w, h, u, r, path, fill, hot, line, ring }, o = {}) {
    const cx = w * (o.x ?? .5), cy = h * .56, R = Math.max(w * .54, h * .62), T = 26; for (let t = 0; t < T; t++) { const q0 = R * (.2 + .8 * t / T), q1 = R * (.2 + .8 * (t + .82) / T), n = 48 + Math.floor(t / 5) * 16; let used = r() < .6; for (let i = 0; i < n; i++) { if (r() < .22) used = !used; const a = i / n * TAU, b = (i + .86) / n * TAU, c = r() < .022; if (used || c) fill(() => { g.arc(cx, cy, q1, a, b); g.arc(cx, cy, q0, b, a, true); }, c ? .95 : .16 + r() * .42, c ? hot : line); else path(() => g.arc(cx, cy, (q0 + q1) / 2, a, b), .25, .7); } }
    ring(cx, cy, R * .17 / u, .9, 1.6); ring(cx, cy, R * .07 / u, .9, 1.6); const a = -.9 + r() * .7; path(() => { g.moveTo(cx + Math.cos(a) * R * 1.06, cy + Math.sin(a) * R * 1.06); g.lineTo(cx + Math.cos(a) * R * .22, cy + Math.sin(a) * R * .22); }, 1, 2.6, hot);
  },
  // permissions: a wall of bits, nine to a file
  bits({ g, w, h, u, r, path, fill, hot, line }) {
    const s = Math.max(w / 62, h / 26), W = Math.ceil(w / s) + 1, H = Math.ceil(h / s) + 1, hr = Math.floor(H * (.42 + r() * .16)); for (let y = 0; y < H; y++) { let p = null; for (let x = 0; x < W; x++) { const b = x % 10; if (b === 0) { p = [[1, 1, 0, 1, 0, 0, 1, 0, 0], [1, 1, 1, 1, 0, 1, 1, 0, 1], [1, 1, 0, 0, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1, 1, 1, 1], [1, 0, 0, 1, 0, 0, 0, 0, 0], [1, 1, 0, 1, 1, 0, 0, 0, 0]][Math.floor(r() * r() * 6)]; continue; } const on = p[b - 1], X = x * s - s * .4, Y = y * s, m = s * .17, hl = y === hr; if (on) fill(() => g.rect(X + m, Y + m, s - m * 2, s - m * 2), hl ? 1 : .3 + .4 * (((b - 1) / 3 | 0) === 0 ? 1 : ((b - 1) / 3 | 0) === 1 ? .55 : .2), hl ? hot : line); else path(() => g.rect(X + m, Y + m, s - m * 2, s - m * 2), hl ? .95 : .3, .9, hl ? hot : undefined); } }
  },
  // keys: the line engraving that protects banknotes
  guilloche({ g, w, h, u, r, path, hot }, o = {}) {
    const ros = (cx, cy, R, a, b, n, c, al) => { for (let j = 0; j < n; j++) path(() => { for (let i = 0; i <= 720; i++) { const t = i / 720 * TAU, q = R * (.62 + .2 * Math.sin(a * t + j / n * TAU) + .16 * Math.cos(b * t - j / n * TAU * 2)), x = cx + Math.cos(t) * q, y = cy + Math.sin(t) * q; i ? g.lineTo(x, y) : g.moveTo(x, y); } }, al, .8, c); };
    for (let j = 0; j < 34; j++) path(() => { for (let x = -5; x <= w + 5; x += w / 260) { const t = x / w * TAU, y = h / 2 + Math.sin(t * 3 + j * .19) * h * .3 * Math.cos(t * .5 + j * .05) + Math.sin(t * 7 - j * .1) * h * .09; x < 0 ? g.moveTo(x, y) : g.lineTo(x, y); } }, .3, .8);
    const a = 5 + Math.floor(r() * 7), b = 8 + Math.floor(r() * 11), R = h * .52; if (o.two) { ros(w * .34, h * .5, R, a, b, 22, undefined, .55); ros(w * .66, h * .5, R, a, b, 22, hot, .6); } else { ros(w * .5, h * .5, R * 1.12, a, b, 30, undefined, .5); ros(w * .5, h * .5, R * .46, b, a, 16, hot, .75); }
  },
  // a day as a circle: work that starts by the clock
  dial({ g, w, h, u, r, path, dot, hot, ring }, o = {}) {
    const cx = w * .5, cy = h * .5, R = Math.max(h * .47, w * .2); for (let q = 0; q < 34; q++) { const Q = R * (.42 + q * .062); for (let i = 0; i < 24 * 12; i++) { if (r() < .5 + q * .011) continue; const a = i / 288 * TAU; path(() => g.arc(cx, cy, Q, a, a + TAU / 288 * (.5 + r() * 3)), .16 + r() * .42, 1.5); } }
    for (let i = 0; i < 96; i++) { const a = i / 96 * TAU, l = i % 24 ? i % 4 ? .025 : .055 : .1; path(() => { g.moveTo(cx + Math.cos(a) * R * .36, cy + Math.sin(a) * R * .36); g.lineTo(cx + Math.cos(a) * R * (.36 - l), cy + Math.sin(a) * R * (.36 - l)); }, .85, i % 24 ? 1 : 2); }
    const n = o.jobs ?? 3; for (let j = 0; j < n; j++) { const a = (j / n + r() * .12) * TAU; path(() => { g.moveTo(cx + Math.cos(a) * R * .2, cy + Math.sin(a) * R * .2); g.lineTo(cx + Math.cos(a) * w, cy + Math.sin(a) * w); }, .95, 2.2, hot); dot(cx + Math.cos(a) * R * .74, cy + Math.sin(a) * R * .74, 6, 1, hot); } ring(cx, cy, 6, 1, 1.6, hot);
  },
  // the way of a packet around the world
  globe({ g, w, h, u, r, path, dot, hot, fill }, o = {}) {
    const cx = w * (o.x ?? .5), cy = h * (o.big ? 1.02 : .55), R = o.big ? Math.max(w * .5, h * .9) : Math.max(h * .62, w * .26), tl = -.38, ro = r() * TAU, nz = noise(r); const pr = (la, lo) => { const x = Math.cos(la) * Math.sin(lo + ro), y0 = Math.sin(la), z0 = Math.cos(la) * Math.cos(lo + ro), y = y0 * Math.cos(tl) - z0 * Math.sin(tl), z = y0 * Math.sin(tl) + z0 * Math.cos(tl); return [cx + x * R, cy - y * R, z]; };
    for (let a = -80; a <= 80; a += 10) path(() => { let on = false; for (let b = 0; b <= 360; b += 4) { const p = pr(a / 57.3, b / 57.3); if (p[2] > 0) { on ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); on = true; } else on = false; } }, .24, .7); for (let b = 0; b < 360; b += 10) path(() => { let on = false; for (let a = -80; a <= 80; a += 4) { const p = pr(a / 57.3, b / 57.3); if (p[2] > 0) { on ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); on = true; } else on = false; } }, .24, .7);
    for (let i = 0; i < 5200; i++) { const y = 1 - 2 * (i + .5) / 5200, la = Math.asin(y), lo = i * 2.39996, v = nz(Math.cos(la) * Math.sin(lo) * 2.1 + 9, y * 2.1 + Math.cos(la) * Math.cos(lo) * 2 + 9); if (v < .53) continue; const p = pr(la, lo); if (p[2] > .02) dot(p[0], p[1], 1.5 + p[2] * 1.1, .25 + p[2] * .55); }
    path(() => g.arc(cx, cy, R, 0, TAU), .9, 1.5); const H = o.hops ?? 6, P = Array.from({ length: H }, (_, i) => { for (let t = 0; t < 60; t++) { const la = (-.4 + r() * 1.3), lo = -ro - 1.05 + (i + .5) / H * 2.1 + (r() - .5) * .2, p = pr(la, lo); if (p[2] > .3 && p[1] > h * .1 && p[1] < h * .92) return p; } return pr(.3, -ro); }); for (let i = 1; i < P.length; i++) { const [a, b] = [P[i - 1], P[i]], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; path(() => { g.moveTo(a[0], a[1]); g.quadraticCurveTo(mx + (mx - cx) * .3, my + (my - cy) * .3 - R * .1, b[0], b[1]); }, 1, 2.3, hot); } for (const p of P) dot(p[0], p[1], 5.5, 1, hot);
  },
  // a history with branches that part and meet again
  branches({ g, w, h, u, r, path, dot, ring, hot, paper, fill }, o = {}) {
    const L = 9, dy = h / (L + .6), n = Math.round(w / u / 24), dx = w / (n - 1), y = l => dy * (l + .8), main = 4; let live = new Map([[main, 0]]); const ev = [], pts = []; for (let i = 1; i < n + 2; i++) { const ks = [...live.keys()], l = ks[Math.floor(r() * ks.length)]; pts.push([i, l]); const q = r(); if (q < .5) { const t = l + (r() < .5 ? -1 : 1) * (1 + Math.floor(r() * 2)); if (t >= 0 && t < L && !live.has(t)) { ev.push([l, t, i]); live.set(t, i); } } else if (q < .7 && l !== main) { const to = ks.filter(z => z !== l).sort((a, b) => Math.abs(a - l) - Math.abs(b - l))[0]; ev.push([l, to, i]); path(() => { g.moveTo(live.get(l) * dx + dx, y(l)); g.lineTo(i * dx, y(l)); }, .8, 1.7); live.delete(l); } }
    for (const [l, s] of live) path(() => { g.moveTo(l === main ? -9 : s * dx + dx, y(l)); g.lineTo(w + 9, y(l)); }, l === main ? 1 : .8, l === main ? 3 : 1.7, l === main ? hot : undefined); for (const [a, b, i] of ev) path(() => { g.moveTo(i * dx, y(a)); g.bezierCurveTo(i * dx + dx * .6, y(a), i * dx + dx * .4, y(b), i * dx + dx, y(b)); }, .8, 1.7);
    for (const [i, l] of pts) { fill(() => g.arc(i * dx, y(l), 7 * u, 0, TAU), 1, paper); ring(i * dx, y(l), 7, 1, 1.9, l === main ? hot : undefined); } if (o.back) path(() => { g.moveTo(w * .72, y(main) - 12 * u); g.bezierCurveTo(w * .66, y(main) - h * .36, w * .44, y(main) - h * .36, w * .38, y(main) - 14 * u); }, 1, 2.6, hot);
  },
  // many equal machines, and a change that travels through them
  hexes({ g, w, h, u, r, path, fill, hot, line }) {
    const s = 25 * u, dx = s * 1.732, dy = s * 1.5, ox = w * (.35 + r() * .3), oy = h * (.4 + r() * .2), nz = noise(r); for (let j = -1; j * dy < h + s; j++) for (let i = -1; i * dx < w + s; i++) { const x = i * dx + (j & 1) * dx / 2, y = j * dy, d = Math.hypot(x - ox, y - oy) / (330 * u) + nz(i * .22, j * .22) * .5, a = Math.max(0, 1 - d), hx = q => () => { for (let e = 0; e < 6; e++) { const t = e / 6 * TAU + TAU / 12, X = x + Math.cos(t) * q, Y = y + Math.sin(t) * q; e ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.closePath(); }; if (a > .12) fill(hx(s * .86), Math.min(.95, a * 1.15), hot); else if (r() < .3) fill(hx(s * .86), .05 + r() * .22, line); path(hx(s * .86), .42, .9); }
  },
  // boxes in boxes: containers, packages, virtual machines, racks
  stacks({ g, w, h, u, r, fill, path, hot, line, paper }, o = {}) {
    const s = 58 * u, X = (i, j, z) => [w * .5 + (i - j) * s * .866, h * .66 + (i + j) * s * .5 - z * s * .56], face = (p, a, c, n, dir) => { const q = () => { g.moveTo(...p[0]); p.slice(1).forEach(v => g.lineTo(...v)); g.closePath(); }; fill(q, 1, paper); fill(q, a, c); for (let t = 1; t < n; t++) { const f = t / n, A = dir ? [p[0], p[1], p[3], p[2]] : [p[0], p[3], p[1], p[2]]; path(() => { g.moveTo(A[0][0] + (A[1][0] - A[0][0]) * f, A[0][1] + (A[1][1] - A[0][1]) * f); g.lineTo(A[2][0] + (A[3][0] - A[2][0]) * f, A[2][1] + (A[3][1] - A[2][1]) * f); }, .5, .7); } path(q, .95, 1.1); };
    const n = Math.ceil(w / s / 1.5), nz = noise(r); for (let i = -n; i < n; i++) for (let j = -n; j < n; j++) { const c = X(i, j, 0); if (c[0] < -s * 2 || c[0] > w + s * 2 || c[1] < -s * 3 || c[1] > h + s * 9) continue; const H = Math.floor(nz(i * .28 + 40, j * .28 + 40) * (o.tall ?? 8)); for (let z = 0; z < H; z++) { const t = r() < .07 && z === H - 1, f = t ? hot : line; face([X(i, j + 1, z + 1), X(i + 1, j + 1, z + 1), X(i + 1, j + 1, z), X(i, j + 1, z)], t ? .75 : .34, f, 6, 1); face([X(i + 1, j, z + 1), X(i + 1, j + 1, z + 1), X(i + 1, j + 1, z), X(i + 1, j, z)], t ? .9 : .58, f, 6, 1); if (z === H - 1) face([X(i, j, z + 1), X(i + 1, j, z + 1), X(i + 1, j + 1, z + 1), X(i, j + 1, z + 1)], t ? .55 : .08, f, 1); } if (!H) path(() => { const p = [X(i, j, 0), X(i + 1, j, 0), X(i + 1, j + 1, 0), X(i, j + 1, 0)]; g.moveTo(...p[0]); p.slice(1).forEach(v => g.lineTo(...v)); g.closePath(); }, .22, .8); }
  },
  // the ground under a problem: contour lines, and the route across them
  contours({ g, w, h, u, r, path, dot, hot, ring }, o = {}) {
    const nz = noise(r), s = 9 * u, W = Math.ceil(w / s) + 1, H = Math.ceil(h / s) + 1, f = (x, y) => nz(x * .021 + 3, y * .024 + 3) * .72 + nz(x * .058 + 60, y * .058 + 60) * .24 + nz(x * .15, y * .15 + 9) * .04, F = Array.from({ length: H + 1 }, (_, y) => Array.from({ length: W + 1 }, (_, x) => f(x, y))); for (let l = 0; l < 42; l++) { const v = .12 + l * .019, big = l % 5 === 0; path(() => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const a = F[y][x], b = F[y][x + 1], c = F[y + 1][x + 1], d = F[y + 1][x], e = []; const I = (p, q) => (v - p) / (q - p); if ((a < v) !== (b < v)) e.push([x + I(a, b), y]); if ((b < v) !== (c < v)) e.push([x + 1, y + I(b, c)]); if ((d < v) !== (c < v)) e.push([x + I(d, c), y + 1]); if ((a < v) !== (d < v)) e.push([x, y + I(a, d)]); for (let i = 0; i + 1 < e.length; i += 2) { g.moveTo(e[i][0] * s, e[i][1] * s); g.lineTo(e[i + 1][0] * s, e[i + 1][1] * s); } } }, big ? .8 : .36, big ? 1.4 : .8); }
    if (o.route !== false) { const p = []; for (let i = 0; i < 9; i++) p.push([w * (.06 + i * .11), h * (.5 + (r() - .5) * .5)]); g.setLineDash?.([9 * u, 8 * u]); path(() => curve(g, p), 1, 2.6, hot); g.setLineDash?.([]); dot(...p[0], 6, 1, hot); dot(...p.at(-1), 6, 1, hot); ring(...p.at(-1), 14, 1, 1.6, hot); }
  },
  // many channels of measurement, and the one that crosses its limit
  traces({ g, w, h, u, r, path, hot, fill }, o = {}) {
    const n = 13, bad = 4 + Math.floor(r() * 5), at = .52 + r() * .16; for (let c = 0; c < n; c++) { const y0 = h * (c + .75) / (n + .5), nz = noise(r), b = c === bad, amp = h / n * (b ? 1.5 : .7) * (.6 + r() * .7), f = 14 + r() * 60; path(() => { for (let i = 0; i <= 700; i++) { const t = i / 700, up = b ? Math.max(0, Math.min(1, (t - at) * 9)) * (o.flat ? 0 : 1) * (t > at + .3 ? Math.max(0, 1 - (t - at - .3) * 6) : 1) : 0, y = y0 - (nz(t * f, c) - .5) * amp * (.5 + nz(t * 6, c + 30)) - up * h * .3 - (nz(t * 320, c) - .5) * amp * .3; i ? g.lineTo(t * w, y) : g.moveTo(t * w, y); } }, b ? 1 : .5, b ? 2.4 : 1, b ? hot : undefined); path(() => { g.moveTo(0, y0 + h / n * .34); g.lineTo(w, y0 + h / n * .34); }, .16, .7); }
    for (let i = 0; i < 25; i++) path(() => { g.moveTo(w * i / 24, 0); g.lineTo(w * i / 24, h); }, i % 6 ? .07 : .2, .8); fill(() => g.rect(w * at, 0, w * .3, h), .08, hot);
  },
  // processes in time: when each one ran, waited and ended
  schedule({ g, w, h, u, r, path, fill, hot, line }, o = {}) {
    const n = 24, rh = h / n, hog = Math.floor(n * (.35 + r() * .3)); for (let y = 0; y < n; y++) { let x = -r() * w * .06; const b = y === hog && !o.calm, st = b ? w * .16 : r() * r() * w * .5; path(() => { g.moveTo(0, (y + .5) * rh); g.lineTo(w, (y + .5) * rh); }, .16, .7); x = st; const end = b ? w * 1.1 : w * (.5 + r() * .7); while (x < end) { const l = b ? w * (.05 + r() * .22) : w * (.004 + r() * r() * .075), gp = b ? w * .003 : w * (.003 + r() * r() * .05); fill(() => g.rect(x, y * rh + rh * .24, l, rh * .52), b ? .95 : .26 + r() * .5, b ? hot : line); x += l + gp; } if (end < w) path(() => { g.moveTo(end, y * rh + rh * .12); g.lineTo(end, y * rh + rh * .88); }, .9, 1.6); if (y && r() < .45) { const q = y - 1 - Math.floor(r() * Math.min(y, 4)); path(() => { g.moveTo(st, (q + .5) * rh); g.lineTo(st, (y + .5) * rh); }, .5, 1); } }
  },
  // the text itself: columns of log lines, with the lines that match
  text({ g, w, h, u, r, text, fill, hot }, o = {}) {
    const s = 11.5, lh = s * 1.5 * u, cols = Math.ceil(w / (430 * u)); let y = lh * .6; const every = .05 + r() * .05; for (let c = 0; c < cols; c++) { const x = c * 430 * u + 10 * u; g.save(); g.beginPath(); g.rect(x - 4 * u, 0, 418 * u, h); g.clip(); for (y = lh * .8; y < h + lh; y += lh) { const t = LOG[Math.floor(r() * LOG.length)].replace(/%/g, () => Math.floor(r() * 254)), m = r() < every, ts = `${String(Math.floor(r() * 24)).padStart(2, '0')}:${String(Math.floor(r() * 60)).padStart(2, '0')}:${String(Math.floor(r() * 60)).padStart(2, '0')} `; if (m) fill(() => g.rect(x - 4 * u, y - lh * .74, 412 * u, lh * .98), .16, hot); text(ts + t, x, y, s, m ? 1 : .34 + r() * .24, m ? hot : undefined); } g.restore(); }
  },
  // disorder on the left, order on the right
  sorting({ g, w, h, u, r, path, hot }) {
    const N = 74, S = 16; let a = Array.from({ length: N }, (_, i) => i).map(i => [i, r()]).sort((x, y) => x[1] - y[1]).map(x => x[0]); const rows = [a.slice()]; const step = Math.ceil(N / S * 1.15); for (let k = 0; k < S; k++) { for (let q = 0; q < step; q++) for (let i = 0; i < N - 1; i++) if (a[i] > a[i + 1]) [a[i], a[i + 1]] = [a[i + 1], a[i]]; rows.push(a.slice()); } rows.push(Array.from({ length: N }, (_, i) => i)); const X = k => w * (k / (rows.length - 1) * 1.04 - .02), Y = i => h * (i + .5) / N; for (let v = 0; v < N; v++) { const c = v % 11 === 5; path(() => rows.forEach((q, k) => { const y = Y(q.indexOf(v)); if (!k) g.moveTo(X(0), y); else { const p = Y(rows[k - 1].indexOf(v)), m = (X(k) - X(k - 1)) / 2; g.bezierCurveTo(X(k - 1) + m, p, X(k) - m, y, X(k), y); } }), c ? 1 : .5, c ? 2.2 : 1.1, c ? hot : undefined); }
  },
  // one thing decides, and the way splits; again and again
  decide({ g, w, h, u, r, path, dot, hot }) {
    const go = (x, y, sp, d, on, dx) => { if (d > 7 || x > w + 20) return; const yes = r() < .5; for (const s of [-1, 1]) { const X = x + dx, Y = y + s * sp, lit = on && (s > 0) === yes; path(() => { g.moveTo(x, y); g.bezierCurveTo(x + dx * .55, y, x + dx * .45, Y, X, Y); }, lit ? 1 : .55 - d * .035, lit ? 3 : 1.7 - d * .16, lit ? hot : undefined); if (!lit) go(X, Y, sp * .52, d + 1, false, dx * .97); else go(X, Y, sp * .52, d + 1, true, dx * .97); } dot(x, y, on ? 6 : 3, 1, on ? hot : undefined); };
    go(w * .03, h * .5, h * .25, 0, true, w * .135); path(() => { g.moveTo(-9, h * .5); g.lineTo(w * .03, h * .5); }, 1, 3, hot);
  },
  // the same path again, a little further each time
  orbits({ g, w, h, u, r, path, hot }) {
    const a = 2 + Math.floor(r() * 4), b = a + 1 + Math.floor(r() * 3), d = r() * 2; for (let j = 0; j < 46; j++) { const q = .3 + j / 46 * .75, c = j % 15 === 12; path(() => { for (let i = 0; i <= 500; i++) { const t = i / 500 * TAU, x = w / 2 + Math.sin(a * t + d + j * .035) * w * .47 * q, y = h / 2 + Math.sin(b * t + j * .02) * h * .47 * q; i ? g.lineTo(x, y) : g.moveTo(x, y); } }, c ? .95 : .34, c ? 1.8 : .85, c ? hot : undefined); }
  },
  // who talks to whom: services on a circle, connections across it
  chords({ g, w, h, u, r, path, dot, hot }, o = {}) {
    const cx = w * .5, cy = h * .5, R = Math.max(h * .46, w * .3), ry = Math.min(1, h * .92 / 2 / R), n = 96, p = i => { const a = i / n * TAU; return [cx + Math.cos(a) * R, cy + Math.sin(a) * R * ry]; }, hub = [Math.floor(r() * n), Math.floor(r() * n), Math.floor(r() * n)], fav = Math.floor(r() * n); for (let i = 0; i < 330; i++) { const a = r() < .6 ? hub[i % 3] : Math.floor(r() * n), b = Math.floor(r() * n), A = p(a), B = p(b); path(() => { g.moveTo(...A); g.quadraticCurveTo(cx + (A[0] + B[0] - 2 * cx) * .1, cy + (A[1] + B[1] - 2 * cy) * .1, ...B); }, .26, .85); } for (let i = 0; i < 9; i++) { const A = p(fav), B = p(Math.floor(r() * n)); path(() => { g.moveTo(...A); g.quadraticCurveTo(cx, cy, ...B); }, .95, 1.7, hot); } for (let i = 0; i < n; i++) { const q = p(i), a = i / n * TAU, l = (hub.includes(i) ? 40 : 8 + r() * 22) * u; path(() => { g.moveTo(q[0], q[1]); g.lineTo(q[0] + Math.cos(a) * l, q[1] + Math.sin(a) * l); }, .85, 3.2, i === fav ? hot : undefined); }
  },
  // space that is divided, and divided again
  treemap({ g, w, h, u, r, path, fill, hot, line, paper }, o = {}) {
    const cut = (x, y, W, H, d) => { if (d === 0 || (d < 5 && r() < .13) || Math.min(W, H) < 15 * u) { const c = r() < .045, a = c ? .85 : r() * .4; const m = 1.6 * u; fill(() => g.rect(x + m, y + m, W - m * 2, H - m * 2), a, c ? hot : line); if (!c && r() < .4) { g.save(); g.beginPath(); g.rect(x + m, y + m, W - m * 2, H - m * 2); g.clip(); path(() => { for (let q = -H; q < W; q += 7 * u) { g.moveTo(x + q, y + H); g.lineTo(x + q + H, y); } }, .45, .8); g.restore(); } path(() => g.rect(x + m, y + m, W - m * 2, H - m * 2), .75, 1); return; } const t = .28 + r() * .44; if (W > H * (.8 + r() * .5)) { cut(x, y, W * t, H, d - 1); cut(x + W * t, y, W * (1 - t), H, d - 1); } else { cut(x, y, W, H * t, d - 1); cut(x, y + H * t, W, H * (1 - t), d - 1); } }; cut(-4, -4, w + 8, h + 8, 8);
  },
  // several circuits in one cable
  strands({ g, w, h, u, r, path, hot }, o = {}) {
    const B = o.n ?? 4, ph = Array.from({ length: B }, () => r() * TAU), f = 1.4 + r() * 1.4; for (let b = 0; b < B; b++) for (let i = 0; i < 30; i++) { const c = b === (o.hot ?? 1); path(() => { for (let q = 0; q <= 240; q++) { const t = q / 240, e = Math.sin(t * Math.PI) ** .6, y = h * .5 + (b - (B - 1) / 2) * h * .3 * (1 - e * .86) + Math.sin(t * TAU * f + ph[b]) * h * .19 * e + (i / 30 - .5) * h * (.2 - .1 * e) * Math.cos(t * TAU * f * .5 + ph[b]); q ? g.lineTo(t * w, y) : g.moveTo(0, y); } }, c ? .75 : .38, c ? 1.1 : .9, c ? hot : undefined); }
  },
  // a passage: every frame leads to a smaller one
  passage({ g, w, h, u, r, path, dot, hot }) {
    const ex = w * (.42 + r() * .16), ey = h * (.44 + r() * .12), tw = (r() - .5) * .05, n = 46; for (let i = 0; i < n; i++) { const t = (i / n) ** 1.7, W = w * .72 * (1 - t) + 16 * u, H = h * .74 * (1 - t) + 11 * u, X = w / 2 + (ex - w / 2) * t, Y = h / 2 + (ey - h / 2) * t, a = tw * i, c = i % 12 === 9; path(() => { for (let k = 0; k < 4; k++) { const sx = [1, 1, -1, -1][k] * W, sy = [1, -1, -1, 1][k] * H, x = X + sx * Math.cos(a) - sy * Math.sin(a), y = Y + sx * Math.sin(a) + sy * Math.cos(a); k ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); }, c ? 1 : .25 + t * .6, c ? 2.2 : 1.1, c ? hot : undefined); } for (let i = 0; i < 64; i++) { const a = i / 64 * TAU; path(() => { g.moveTo(ex + Math.cos(a) * 26 * u, ey + Math.sin(a) * 18 * u); g.lineTo(ex + Math.cos(a) * w, ey + Math.sin(a) * w); }, .12, .8); } dot(ex, ey, 7, 1, hot);
  },
  // what depends on what
  graph({ g, w, h, u, r, path, dot, ring, hot, paper, fill }, o = {}) {
    const n = 92, P = Array.from({ length: n }, () => [r() * w * 1.04 - w * .02, r() * h * 1.04 - h * .02]); for (let t = 0; t < 26; t++) for (let i = 0; i < n; i++) { let fx = 0, fy = 0; for (let j = 0; j < n; j++) if (i !== j) { const dx = P[i][0] - P[j][0], dy = P[i][1] - P[j][1], d = Math.hypot(dx, dy) + .01, R = Math.sqrt(w * h / n) * 1.05; if (d < R) { fx += dx / d * (R - d) * .22; fy += dy / d * (R - d) * .22; } } P[i][0] += fx; P[i][1] += fy; } const deg = P.map(() => 0), E = []; P.forEach((p, i) => { P.map((q, j) => [j, Math.hypot(p[0] - q[0], p[1] - q[1])]).sort((a, b) => a[1] - b[1]).slice(1, 3 + Math.floor(r() * 3)).forEach(([j]) => { E.push([i, j]); deg[i]++; deg[j]++; }); }); const c = P.map((p, i) => [i, Math.hypot(p[0] - w * .5, p[1] - h * .5)]).sort((a, b) => a[1] - b[1])[0][0], one = new Set(E.filter(e => e.includes(c)).flat()); for (const [a, b] of E) { const H = a === c || b === c; path(() => { g.moveTo(...P[a]); g.lineTo(...P[b]); }, H ? 1 : .42, H ? 2.3 : 1, H ? hot : undefined); } P.forEach((p, i) => { const s = 4 + deg[i] * 1.5; fill(() => g.arc(p[0], p[1], s * u, 0, TAU), 1, paper); one.has(i) ? dot(p[0], p[1], s, i === c ? 1 : .85, hot) : (ring(p[0], p[1], s, .95, 1.5), dot(p[0], p[1], s * .45, .8)); });
  },
  // a regular structure with one fault in it
  fault({ g, w, h, u, r, path, dot, hot, ring }) {
    const s = 21 * u, fx = w * (.44 + r() * .14), fy = h * (.42 + r() * .16), D = (x, y) => { const dx = x - fx, dy = y - fy, a = Math.atan2(dy, dx) / TAU, q = Math.exp(-Math.hypot(dx, dy) / (300 * u)); return [x + a * s * 3.4 * (.3 + q), y + Math.sin(a * TAU * 2) * s * .6 * q]; }; for (let y = -2; y * s < h + s * 3; y++) path(() => { let on = false; for (let x = -3; x * s < w + s * 4; x++) { const X = x * s, Y = y * s, cut = Math.abs(Y - fy) < s * .5 && X < fx; if (cut) { on = false; continue; } const p = D(X, Y); on ? g.lineTo(...p) : g.moveTo(...p); on = true; } }, .72, 1); for (let x = -3; x * s < w + s * 4; x++) path(() => { for (let y = -2; y * s < h + s * 3; y++) { const p = D(x * s, y * s); y > -2 ? g.lineTo(...p) : g.moveTo(...p); } }, .62, 1); for (let i = 0; i < 5; i++) ring(fx, fy, 16 + i * 24, .95 - i * .17, 2 - i * .25, hot); dot(fx, fy, 7, 1, hot);
  },
  // a trace that somebody left behind
  print({ g, w, h, u, r, path, hot }, o = {}) {
    const nz = noise(r), cx = w * (o.x ?? .5), cy = h * .54, k = 6.8 * u; for (let i = 1; i < 130; i++) { const c = o.hot !== false && i > 24 && i < 28, seg = []; let on = false; path(() => { for (let q = 0; q <= 300; q++) { const t = q / 300 * TAU, R = i * k, x = cx + Math.cos(t) * R * (1.02 + .1 * Math.sin(t * 2)), y = cy + Math.sin(t) * R * (Math.sin(t) > 0 ? .8 : 1.12) + Math.max(0, Math.sin(t)) * Math.cos(t * 2) * R * .12, X = x + (nz(x / u * .011, y / u * .011) - .5) * 74 * u, Y = y + (nz(x / u * .011 + 50, y / u * .011) - .5) * 74 * u; if (nz(x / u * .045 + 7, y / u * .045 + i) < .2) { on = false; continue; } on ? g.lineTo(X, Y) : g.moveTo(X, Y); on = true; } }, c ? 1 : .6, c ? 2.4 : 1.7, c ? hot : undefined); }
  },
  // what may be lost, and how long it may take: curves of cost over time
  curves({ g, w, h, u, r, path, dot, hot, fill }) {
    for (let i = 0; i < 40; i++) { const a = .2 + i * .028; path(() => { for (let q = 0; q <= 200; q++) { const t = q / 200, y = h * (1.02 - a * (1 - Math.exp(-t * (1.4 + i * .12))) - .3 * a * t); q ? g.lineTo(t * w, y) : g.moveTo(0, y); } }, .36, .9); path(() => { for (let q = 0; q <= 200; q++) { const t = q / 200, y = h * (1.02 - a * (1 - Math.exp(-(1 - t) * (1.4 + i * .12))) - .3 * a * (1 - t)); q ? g.lineTo(t * w, y) : g.moveTo(0, y); } }, .22, .9); } const x = w * (.42 + r() * .16), y = h * (.42 + r() * .1); path(() => { g.moveTo(x, 0); g.lineTo(x, h); }, 1, 2, hot); path(() => { g.moveTo(0, y); g.lineTo(w, y); }, .9, 1.4, hot); dot(x, y, 8, 1, hot); fill(() => g.rect(x, 0, w - x, y), .07, hot);
  },
  // numbers in rows, the way a bill, an inventory or a table shows them
  table({ g, w, h, u, r, text, path, fill, hot }) {
    const s = 13, lh = 21 * u, cw = 96 * u, hr = Math.floor(h / lh * (.4 + r() * .2)); for (let y = 0; y * lh < h + lh; y++) { const H = y === hr; if (H) fill(() => g.rect(0, y * lh - lh * .1, w, lh), .15, hot); for (let x = 0; x * cw < w + cw; x++) { const v = [String(Math.floor(r() * 99999)), (r() * 100).toFixed(2), '0x' + Math.floor(r() * 65535).toString(16).padStart(4, '0'), `10.0.${Math.floor(r() * 30)}.${Math.floor(r() * 250)}`][x % 4]; text(v, x * cw + 8 * u, y * lh + lh * .62, s, H ? 1 : .32 + r() * .34, H ? hot : undefined); } path(() => { g.moveTo(0, y * lh - lh * .1); g.lineTo(w, y * lh - lh * .1); }, .16, .7); }
  },
};

// Draws one plate on a canvas context of w by h. The same id always gives the same plate.
// `weight` makes all lines finer (the large backdrop) or stronger (the small pictures of the outline).
export function paint(g, w, h, { id, plate, ink = 'petrol', opt = {}, night = false, weight = 1 }) {
  const c = INKS[ink][night ? 1 : 0], bg = g.createLinearGradient(0, 0, w * .3, h); bg.addColorStop(0, c[0]); bg.addColorStop(1, c[1]);
  g.globalAlpha = 1; g.fillStyle = bg; g.fillRect(0, 0, w, h); g.lineCap = 'round'; g.lineJoin = 'round';
  g.save(); PLATES[plate](kit(g, w, h, c, seeded(id), weight), opt); g.restore(); g.globalAlpha = 1;
}

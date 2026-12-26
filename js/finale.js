/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The victory show for the "Impossible" scenario: night-sky fireworks, fighter jets with coloured contrails, confetti
// and a crowd that bows in thanks. Pure DOM, SVG and canvas (no libraries). `playFinale` returns a function that closes it.
// With "reduce motion" switched on in the system, the show is a still picture with the same message.

const THANKS = ['Thank you', 'Gracias', 'Danke', 'Gratias', 'ขอบคุณ', 'ありがとう', '谢谢']; // the crowd thanks you in all seven languages
const SKIN = ['#f1c9a5', '#d9a273', '#a56b45', '#7a4a2d', '#f6d8bd'];
const CLOTH = ['#2f6fdb', '#d94a4a', '#2e9e6b', '#e0a526', '#8a5bd1', '#e8e8ee', '#1f8f9e', '#d96ba0', '#4b5563'];

// A jet seen from above, nose to the right.
const JET = `<svg viewBox="0 0 124 40" class="jetsvg"><path d="M118 20 L96 16 L70 15 L44 2 L34 2 L50 15 L22 15 L12 8 L6 8 L12 20 L6 32 L12 32 L22 25 L50 25 L34 38 L44 38 L70 25 L96 24 Z" fill="#cdd5e1" stroke="#5b6678" stroke-width="1.5" stroke-linejoin="round"/><ellipse cx="88" cy="20" rx="9" ry="3.2" fill="#2f6fdb" opacity=".85"/><circle cx="3" cy="20" r="3.5" fill="#ffb347"/></svg>`;
// Formation: the leader and two pairs behind it. Each jet draws its own contrail.
const FORMATION = [[0, 0], [-62, -28], [-62, 28], [-124, -56], [-124, 56]];
const formation = (cls, colors) => `<div class="jets ${cls}">${FORMATION.map(([x, y], i) => `<div class="jet" style="--x:${x}px;--y:${y}px"><i class="trail" style="--c:${colors[i % colors.length]}"></i>${JET}</div>`).join('')}</div>`;

// One standing person, side view, whose upper body bows from the hip.
function person(i, n) {
  const skin = SKIN[(i * 3) % SKIN.length], top = CLOTH[(i * 5 + 2) % CLOTH.length], pants = i % 3 === 0 ? '#27303f' : i % 3 === 1 ? '#3b4558' : '#1f2937';
  const hair = ['#2b1b12', '#111', '#6b4423', '#c9c9c9', '#8b5a2b'][i % 5], cap = i % 4 === 1;
  const face = i < n / 2 ? 1 : -1; // the left half faces right and the right half faces left, so everybody bows towards the middle
  return `<svg class="ppl" viewBox="0 0 44 92" style="--d:${(i * 0.37).toFixed(2)}s;transform:scaleX(${face})" aria-hidden="true">
    <rect x="11" y="52" width="8" height="36" rx="4" fill="${pants}"/><rect x="22" y="52" width="8" height="36" rx="4" fill="${pants}"/>
    <rect x="9" y="86" width="13" height="5" rx="2.5" fill="#111"/><rect x="20" y="86" width="13" height="5" rx="2.5" fill="#111"/>
    <g class="up"><rect x="8" y="20" width="26" height="38" rx="11" fill="${top}"/><rect x="26" y="26" width="7" height="26" rx="3.5" fill="${top}" stroke="rgba(0,0,0,.18)"/>
      <circle cx="21" cy="12" r="9.5" fill="${skin}"/><path d="M11.5 11 A9.6 9.6 0 0 1 30.5 9.5 L26 9 Q20 5 11.5 11Z" fill="${hair}"/>${cap ? '<path d="M10.5 9 Q21 -1 31.5 9 L36 10.5 L10.5 11Z" fill="#1f2937"/>' : ''}</g></svg>`;
}

export function playFinale({ title, sub, cert, close }) {
  document.getElementById('finale')?.remove();
  const reduce = !!matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const opener = document.activeElement;
  const el = document.createElement('div');
  el.id = 'finale'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', title);
  if (reduce) el.classList.add('still');
  const N = 11;
  el.innerHTML = `<canvas class="fw"></canvas><canvas class="fw cf"></canvas>
    <svg class="mtn" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true"><path d="M0 220 L0 150 L120 90 L210 140 L330 40 L450 130 L560 80 L690 160 L820 60 L940 130 L1060 85 L1200 150 L1200 220Z" fill="#0b1026"/><path d="M0 220 L0 185 L160 140 L300 180 L470 120 L640 185 L800 135 L980 185 L1100 150 L1200 190 L1200 220Z" fill="#070a18"/></svg>
    ${reduce ? '' : formation('pass1', ['#ffffff']) + formation('pass2', ['#35c46a', '#ffffff', '#e5484d']) + formation('pass3', ['#ffd166', '#ff7b72', '#58a6ff', '#c792ea', '#7ee787'])}
    <div class="crowd" aria-hidden="true">${Array.from({ length: N }, (_, i) => person(i, N)).join('')}</div>
    <div class="fcard"><div class="trophy" aria-hidden="true">🏆</div><h2></h2><p class="fsub"></p><p class="fcert"></p><div class="thx" aria-live="off"></div><button type="button" class="fclose"></button></div>`;
  el.querySelector('h2').textContent = title;
  el.querySelector('.fsub').textContent = sub;
  el.querySelector('.fcert').textContent = cert;
  const btn = el.querySelector('.fclose'); btn.textContent = close;
  document.body.append(el);
  el.tabIndex = -1; el.focus({ preventScroll: true }); // focus the dialog now and the button a moment later, so the Enter that solved the scenario cannot press it
  setTimeout(() => alive && btn.focus({ preventScroll: true }), 900);

  const timers = []; let raf = 0, alive = true;
  const stop = () => {
    if (!alive) return; alive = false; cancelAnimationFrame(raf); timers.forEach(clearInterval);
    removeEventListener('keydown', onKey); removeEventListener('resize', fit);
    el.classList.add('out'); setTimeout(() => el.remove(), 350); try { opener?.focus?.(); } catch { /* ignore */ }
  };
  const t0 = performance.now(); // the Enter that solved the scenario is still travelling up the page and must not close the show at once
  const onKey = e => { if (e.key === 'Escape' || ((e.key === 'Enter' || e.key === ' ') && performance.now() - t0 > 800)) { e.preventDefault(); stop(); } };
  addEventListener('keydown', onKey);
  btn.onclick = stop;

  // "Thank you" in seven languages, one after the other.
  const thx = el.querySelector('.thx'); let ti = 0;
  const say = () => { thx.textContent = THANKS[ti++ % THANKS.length]; thx.classList.remove('pop'); void thx.offsetWidth; thx.classList.add('pop'); };
  say(); if (!reduce) timers.push(setInterval(say, 1500));

  // Fireworks and confetti on a canvas that fills the screen.
  const [cv, cv2] = el.querySelectorAll('canvas'), ctx = cv.getContext('2d'), cx2 = cv2.getContext('2d'); // fireworks fade into trails on the first canvas, the confetti is redrawn clean on the second
  let W = 0, H = 0, dpr = 1;
  function fit() { dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; for (const c of [cv, cv2]) { c.width = W * dpr; c.height = H * dpr; c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0); } }
  fit(); addEventListener('resize', fit);
  if (reduce) { ctx.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 90; i++) { ctx.beginPath(); ctx.arc(Math.random() * W, Math.random() * H * 0.6, Math.random() * 1.6 + 0.3, 0, 7); ctx.fill(); } return stop; }

  const rockets = [], sparks = [], confetti = [], rnd = (a, b) => a + Math.random() * (b - a);
  const launch = (x = rnd(W * 0.1, W * 0.9), big = false) => rockets.push({ x, y: H, vx: rnd(-1, 1), vy: -rnd(H * 0.0155, H * 0.0205), hue: rnd(0, 360), big });
  function burst(x, y, hue, big) {
    const kind = Math.random(), n = big ? 170 : 90, sp = big ? 6.2 : 4.4;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, s = kind < 0.4 ? sp * rnd(0.25, 1) : kind < 0.75 ? sp : sp * (i % 2 ? 1 : 0.55); // scattered, ring or two rings
      sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: rnd(55, 95), max: 95, hue: hue + rnd(-18, 18), tw: Math.random() < 0.25 });
    }
    if (kind > 0.9) for (let i = 0; i < 40; i++) sparks.push({ x, y, vx: rnd(-1.6, 1.6), vy: rnd(-1.6, 1.6), life: rnd(70, 110), max: 110, hue: 45, tw: true }); // gold glitter
  }
  const spawnConfetti = k => { for (let i = 0; i < k; i++) confetti.push({ x: rnd(0, W), y: rnd(-H * 0.2, -10), vx: rnd(-0.6, 0.6), vy: rnd(1.2, 3), w: rnd(5, 10), h: rnd(8, 15), r: rnd(0, 6), vr: rnd(-0.2, 0.2), hue: rnd(0, 360) }); };
  for (let i = 0; i < 6; i++) setTimeout(() => alive && launch(W * (0.12 + i * 0.15), i === 2 || i === 3), 200 + i * 260); // opening salvo
  spawnConfetti(160);
  timers.push(setInterval(() => { if (rockets.length < 6) launch(); }, 520));
  timers.push(setInterval(() => { for (let i = 0; i < 4; i++) setTimeout(() => alive && launch(W * (0.2 + i * 0.2), true), i * 180); spawnConfetti(120); }, 7000));
  timers.push(setInterval(() => spawnConfetti(25), 900));

  function frame() {
    if (!alive) return;
    ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(0, 0, W, H); // fade the old frame so that everything leaves a trail
    ctx.globalCompositeOperation = 'lighter';
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i]; r.x += r.vx; r.y += r.vy; r.vy += 0.16;
      ctx.fillStyle = `hsl(${r.hue} 100% 80%)`; ctx.fillRect(r.x - 1.2, r.y - 1.2, 2.4, 2.4);
      if (r.vy >= -0.6) { burst(r.x, r.y, r.hue, r.big); rockets.splice(i, 1); }
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i]; p.x += p.vx; p.y += p.vy; p.vx *= 0.985; p.vy = p.vy * 0.985 + 0.045; p.life--;
      const a = Math.max(0, p.life / p.max), tw = p.tw && p.life % 6 < 2 ? 0.25 : 1;
      ctx.fillStyle = `hsla(${p.hue} 100% ${55 + 25 * a}% / ${a * tw})`; ctx.beginPath(); ctx.arc(p.x, p.y, 1.2 + 1.6 * a, 0, 7); ctx.fill();
      if (p.life <= 0) sparks.splice(i, 1);
    }
    cx2.clearRect(0, 0, W, H);
    for (let i = confetti.length - 1; i >= 0; i--) {
      const c = confetti[i]; c.x += c.vx + Math.sin(c.y / 40 + c.r) * 0.5; c.y += c.vy; c.r += c.vr;
      cx2.save(); cx2.translate(c.x, c.y); cx2.rotate(c.r); cx2.scale(1, Math.abs(Math.cos(c.r * 1.7)) * 0.9 + 0.1); cx2.fillStyle = `hsl(${c.hue} 90% 60%)`; cx2.fillRect(-c.w / 2, -c.h / 2, c.w, c.h); cx2.restore();
      if (c.y > H + 20) confetti.splice(i, 1);
    }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return stop;
}

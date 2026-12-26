/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The doomsday screen, shown when the time of the Impossible scenario runs out: missiles come down, bombs explode, mushroom clouds rise,
// the city burns and collapses, people run and fall, and children cry in the dark. Pure DOM, SVG and canvas, with synthesized sound
// (with a mute button). With "reduce motion" switched on, it is a still picture with the same message and no sound.

const person = (kind, i) => kind === 'kid'
  ? `<svg class="pp kid" viewBox="0 0 24 44" style="--i:${i}"><circle cx="12" cy="8" r="6"/><path d="M5 18 Q12 13 19 18 L18 32 L14 32 L14 43 L10 43 L10 32 L6 32Z"/></svg>`
  : `<svg class="pp" viewBox="0 0 30 70" style="--i:${i}"><circle cx="15" cy="9" r="7"/><path d="M6 20 Q15 14 24 20 L26 40 L21 41 L20 69 L16 69 L15 46 L14 46 L13 69 L9 69 L8 41 L4 40Z"/></svg>`;

const MUSH = `<svg viewBox="0 0 200 270" class="mushsvg"><defs><radialGradient id="dmc" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="#fff3b0"/><stop offset=".35" stop-color="#ff9a2e"/><stop offset=".75" stop-color="#9c2b0e"/><stop offset="1" stop-color="#2a0b08"/></radialGradient><linearGradient id="dms" x1="0" x2="1"><stop offset="0" stop-color="#3b110a"/><stop offset=".5" stop-color="#ff8a2a"/><stop offset="1" stop-color="#3b110a"/></linearGradient></defs>
<path d="M82 270 C90 210 78 170 90 128 L110 128 C122 170 110 210 118 270Z" fill="url(#dms)"/><ellipse cx="100" cy="108" rx="74" ry="36" fill="url(#dmc)"/><ellipse cx="58" cy="124" rx="38" ry="24" fill="url(#dmc)"/><ellipse cx="142" cy="124" rx="38" ry="24" fill="url(#dmc)"/><ellipse cx="100" cy="76" rx="48" ry="32" fill="url(#dmc)"/><ellipse cx="100" cy="52" rx="26" ry="20" fill="url(#dmc)"/></svg>`;

export function playDoomsday({ title, sub, stats, retry, close, sound, onRetry }) {
  document.getElementById('doom')?.remove();
  const reduce = !!matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const opener = document.activeElement;
  const el = document.createElement('div');
  el.id = 'doom'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', title);
  if (reduce) el.classList.add('still');
  const rnd = (a, b) => a + Math.random() * (b - a);
  // The city: a skyline of buildings with lit windows. Each one collapses at its own moment and then burns.
  let x = 0; const blds = [];
  while (x < 104) { const w = rnd(3.2, 6.8), h = rnd(16, 52); blds.push(`<i class="bld" style="left:${x.toFixed(1)}%;width:${w.toFixed(1)}%;height:${h.toFixed(0)}%;--t:${reduce ? 0 : rnd(2.2, 11).toFixed(1)}s;--r:${rnd(-5, 5).toFixed(1)}deg"><b class="fire" style="--f:${rnd(0.7, 1.4).toFixed(2)}"></b></i>`); x += w * rnd(0.7, 1); }
  const crowd = Array.from({ length: 16 }, (_, i) => `<span class="pw" style="--d:${rnd(0, 3).toFixed(1)}s;--dur:${rnd(2.2, 4.4).toFixed(1)}s;--x:${(3 + i * 6).toFixed(0)}%;--fall:${reduce ? 0 : rnd(3.5, 14).toFixed(1)}s">${person(i % 5 === 3 ? 'kid' : 'adult', i)}</span>`).join('');
  const kids = [14, 33, 52, 71, 88].map((p, i) => `<span class="cry" style="left:${p}%;--d:${(i * 0.7).toFixed(1)}s">${person('kid', i)}<em class="tear" aria-hidden="true">💧</em><em class="sob" aria-hidden="true">${i % 2 ? '😭' : '😢'}</em></span>`).join('');
  el.innerHTML = `<div class="dscene"><div class="dsky"></div><canvas class="dfx"></canvas>
    <div class="mush m1">${MUSH}</div><div class="mush m2">${MUSH}</div><div class="mush m3">${MUSH}</div>
    <div class="dcity">${blds.join('')}</div><div class="dground"></div><div class="dcrowd">${crowd}</div><div class="dkids">${kids}</div></div>
    <div class="dflash"></div><div class="dvig"></div>
    <div class="dcard"><h2></h2><p class="dsub"></p><p class="dstats"></p><div class="dbtns"><button type="button" class="dretry"></button><button type="button" class="dclose"></button></div></div>
    <button type="button" class="dmute" aria-pressed="false"></button>`;
  el.querySelector('h2').textContent = title; el.querySelector('.dsub').textContent = sub; el.querySelector('.dstats').textContent = stats;
  const retryB = el.querySelector('.dretry'), closeB = el.querySelector('.dclose'), muteB = el.querySelector('.dmute');
  retryB.textContent = retry; closeB.textContent = close; muteB.textContent = '🔊'; muteB.title = muteB.ariaLabel = sound;
  document.body.append(el);
  el.tabIndex = -1; el.focus({ preventScroll: true }); // the dialog first and the buttons a moment later, so the Enter that caused the game over cannot press one

  const timers = []; let raf = 0, alive = true, audio = null;
  const stop = () => {
    if (!alive) return; alive = false; cancelAnimationFrame(raf); timers.forEach(t => { clearInterval(t); clearTimeout(t); });
    removeEventListener('keydown', onKey); removeEventListener('resize', fit); try { audio?.close(); } catch { /* ignore */ }
    el.classList.add('out'); setTimeout(() => el.remove(), 400); try { opener?.focus?.(); } catch { /* ignore */ }
  };
  const onKey = e => { if (e.key === 'Escape') { e.preventDefault(); stop(); } };
  addEventListener('keydown', onKey);
  closeB.onclick = stop; retryB.onclick = () => { stop(); onRetry?.(); };
  timers.push(setTimeout(() => alive && retryB.focus({ preventScroll: true }), reduce ? 400 : 5200));
  if (reduce) { el.querySelector('.dfx').remove(); muteB.remove(); return stop; }

  // ---- sound: a siren, a deep rumble and a boom for every blast (all synthesized, no files)
  try {
    const AC = window.AudioContext || window.webkitAudioContext, ac = new AC(), master = ac.createGain(); master.gain.value = 0.3; master.connect(ac.destination);
    const noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), nd = noise.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    const src = (loop) => { const s = ac.createBufferSource(); s.buffer = noise; s.loop = loop; return s; };
    const siren = ac.createOscillator(), sg = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain();
    siren.type = 'sawtooth'; siren.frequency.value = 700; lfo.frequency.value = 0.22; lg.gain.value = 260; sg.gain.value = 0.05;
    lfo.connect(lg); lg.connect(siren.frequency); siren.connect(sg); sg.connect(master); siren.start(); lfo.start();
    const rum = src(true), rf = ac.createBiquadFilter(), rg = ac.createGain(); rf.type = 'lowpass'; rf.frequency.value = 90; rg.gain.value = 0.5; rum.connect(rf); rf.connect(rg); rg.connect(master); rum.start();
    const boom = (big) => { const s = src(false), f = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime; f.type = 'lowpass'; f.frequency.setValueAtTime(big ? 600 : 350, t); f.frequency.exponentialRampToValueAtTime(50, t + 1.6); g.gain.setValueAtTime(big ? 1 : 0.6, t); g.gain.exponentialRampToValueAtTime(0.001, t + 1.8); s.connect(f); f.connect(g); g.connect(master); s.start(t, Math.random()); s.stop(t + 1.9); };
    audio = { boom, close: () => ac.close() };
    muteB.onclick = () => { const off = muteB.getAttribute('aria-pressed') !== 'true'; muteB.setAttribute('aria-pressed', String(off)); muteB.textContent = off ? '🔇' : '🔊'; master.gain.value = off ? 0 : 0.3; ac.resume?.(); };
    ac.resume?.();
  } catch { muteB.remove(); }

  // ---- the canvas: falling missiles, fireballs, shock rings, smoke and embers
  const cv = el.querySelector('.dfx'), ctx = cv.getContext('2d'), scene = el.querySelector('.dscene'), flash = el.querySelector('.dflash');
  let W = 0, H = 0, dpr = 1;
  function fit() { dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  fit(); addEventListener('resize', fit);
  const missiles = [], blasts = [], smoke = [], embers = [], t0 = performance.now();
  const ground = () => H * 0.84;
  const launch = () => { const gx = rnd(W * 0.05, W * 0.95), sx = gx + rnd(-W * 0.25, W * 0.25), dur = rnd(0.9, 1.5); missiles.push({ sx, sy: -20, gx, gy: ground() - rnd(0, H * 0.18), t: 0, dur, trail: [] }); };
  function explode(x, y, big) {
    const R = (big ? rnd(0.2, 0.3) : rnd(0.09, 0.16)) * Math.min(W, H * 1.6);
    blasts.push({ x, y, R, t: 0, dur: big ? 2.2 : 1.4 }); audio?.boom(big);
    flash.style.opacity = big ? '0.95' : '0.55'; setTimeout(() => { if (alive) flash.style.opacity = '0'; }, 70);
    scene.classList.remove('shake'); void scene.offsetWidth; scene.classList.add('shake');
    for (let i = 0; i < (big ? 60 : 26); i++) { const a = rnd(-Math.PI, 0), s = rnd(1.5, big ? 9 : 6); embers.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: rnd(60, 150), max: 150 }); }
    for (let i = 0; i < (big ? 14 : 6); i++) smoke.push({ x: x + rnd(-R * 0.5, R * 0.5), y, r: rnd(18, 50), vy: -rnd(0.3, 1), a: 0.35, grow: rnd(0.2, 0.5) });
  }
  timers.push(setInterval(() => { if (missiles.length < 5) launch(); }, 650));
  for (let i = 0; i < 3; i++) setTimeout(() => alive && launch(), 150 + i * 280);
  timers.push(setInterval(() => alive && explode(rnd(W * 0.1, W * 0.9), ground() - rnd(0, H * 0.25), true), 4200)); // an enormous blast every few seconds
  let last = performance.now();
  function frame(now) {
    if (!alive) return; const dt = Math.min(0.05, (now - last) / 1000); last = now;
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';
    for (let i = smoke.length - 1; i >= 0; i--) { const s = smoke[i]; s.y += s.vy; s.r += s.grow; s.a -= 0.0016; if (s.a <= 0) { smoke.splice(i, 1); continue; } ctx.fillStyle = `rgba(30,22,22,${s.a})`; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.fill(); }
    ctx.globalCompositeOperation = 'lighter';
    for (let i = blasts.length - 1; i >= 0; i--) {
      const b = blasts[i]; b.t += dt; const k = b.t / b.dur; if (k >= 1) { blasts.splice(i, 1); continue; }
      const r = b.R * (1 - Math.pow(1 - Math.min(1, k * 1.6), 3)), a = 1 - k, g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, r);
      g.addColorStop(0, `rgba(255,250,220,${a})`); g.addColorStop(0.3, `rgba(255,190,70,${a * 0.9})`); g.addColorStop(0.7, `rgba(220,60,20,${a * 0.6})`); g.addColorStop(1, 'rgba(120,10,0,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(b.x, b.y, r, 0, 7); ctx.fill();
      ctx.strokeStyle = `rgba(255,220,170,${a * 0.7})`; ctx.lineWidth = 3 + 6 * a; ctx.beginPath(); ctx.arc(b.x, b.y, r * 1.35, 0, 7); ctx.stroke(); // the shock ring
    }
    for (let i = missiles.length - 1; i >= 0; i--) {
      const m = missiles[i]; m.t += dt / m.dur; const k = Math.min(1, m.t), px = m.sx + (m.gx - m.sx) * k, py = m.sy + (m.gy - m.sy) * k * k;
      m.trail.push([px, py]); if (m.trail.length > 22) m.trail.shift();
      ctx.lineCap = 'round'; for (let j = 1; j < m.trail.length; j++) { ctx.strokeStyle = `rgba(255,${120 + j * 5},60,${j / m.trail.length})`; ctx.lineWidth = 1 + j * 0.25; ctx.beginPath(); ctx.moveTo(...m.trail[j - 1]); ctx.lineTo(...m.trail[j]); ctx.stroke(); }
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(px, py, 3, 0, 7); ctx.fill();
      if (m.t >= 1) { explode(m.gx, m.gy, false); missiles.splice(i, 1); }
    }
    for (let i = embers.length - 1; i >= 0; i--) { const e = embers[i]; e.x += e.vx; e.y += e.vy; e.vy += 0.09; e.vx *= 0.99; e.life--; if (e.life <= 0) { embers.splice(i, 1); continue; } const a = e.life / e.max; ctx.fillStyle = `rgba(255,${100 + 120 * a},40,${a})`; ctx.fillRect(e.x, e.y, 2.4, 2.4); }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  void t0;
  return stop;
}

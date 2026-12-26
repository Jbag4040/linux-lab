/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The time limit of the Impossible scenario: a 2:00 briefing countdown, then 1 hour 30 minutes on the clock.
// Every 10 minutes an alert appears in the terminal (some of them are lies, the player is told so), with two more at 5:00 and 1:00.
export const BRIEF_S = 120, LIMIT_S = 90 * 60, PENALTY_S = 5 * 60; // every mistake takes 5:00 off the clock
export const ALERTS = [[4800, 'impA80'], [4200, 'impA70'], [3600, 'impA60'], [3000, 'impA50'], [2400, 'impA40'], [1800, 'impA30'], [1200, 'impA20'], [600, 'impA10'], [300, 'impA5'], [60, 'impA1']]; // [seconds left, text key]
export const CLOCK_KEYS = ['impTime', 'impPen', 'penVerdict', 'penIp', 'penReboot', 'penDeny', 'penMonitor', 'penAccount', 'penCron', 'penKey', 'penLaunch', 'penUfw', 'penRoot', 'penSsh', 'penWindows', 'penUnknown', 'penFailed', 'penEvidence', 'penProtected', 'penPerms', 'penService', 'penFirewall', 'penHostile', 'penSysfile', 'penDestroy', 'penKill', 'rigLine', 'rigTitle', 'rigSub', 'kirkTitle', 'kirkSub', 'kirkCert', 'doomTitle', 'doomSub', 'doomStats', 'doomSound', 'clkBrief', 'clkNow', 'clkLeft', 'clkOver', 'clkRetry', 'clkWon', 'impClockStart', 'impOver', ...ALERTS.map(a => a[1])];
export const fmt = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : String(m)) + ':' + String(x).padStart(2, '0'); };

// el: the bar (children #clkmsg, #clktime, #clkbtn, #clkfill). input: the terminal input, locked while nobody may type.
// ui(): the texts of the current language. say(key, cls): prints a translated line in the terminal. onRetry(): restart after the time ran out.
// onOver(): the time ran out (the doomsday screen).
export function createClock({ el, input, ui, say, onRetry, onOver, now = () => Date.now() }) {
  const $ = id => el.querySelector(id), msg = $('#clkmsg'), time = $('#clktime'), btn = $('#clkbtn'), fill = $('#clkfill');
  let phase = 'off', end = 0, fired = new Set(), timer = 0, left = 0, flashT = 0, hitT = 0;
  const lock = on => { input.disabled = on; if (!on) input.focus(); };
  const secs = () => Math.max(0, Math.ceil((end - now()) / 1000));

  function draw() {
    const u = ui();
    el.hidden = phase === 'off'; el.dataset.phase = phase;
    el.classList.toggle('warn', phase === 'run' && left <= 1800 && left > 600);
    el.classList.toggle('crit', phase === 'run' && left <= 600);
    if (phase === 'brief') { msg.textContent = u.clkBrief(fmt(left)); time.textContent = ''; btn.textContent = u.clkNow; btn.hidden = false; fill.style.width = (left / BRIEF_S * 100) + '%'; }
    else if (phase === 'run') { msg.textContent = u.clkLeft; time.textContent = fmt(left); btn.hidden = true; fill.style.width = (left / LIMIT_S * 100) + '%'; }
    else if (phase === 'won') { msg.textContent = u.clkWon(fmt(left)); time.textContent = ''; btn.hidden = true; fill.style.width = '100%'; }
    else if (phase === 'over') { msg.textContent = u.clkOver; time.textContent = '0:00'; btn.textContent = u.clkRetry; btn.hidden = false; fill.style.width = '0%'; }
  }
  const flash = () => { el.classList.add('flash'); clearTimeout(flashT); flashT = setTimeout(() => el.classList.remove('flash'), 1400); };
  function startRun() { phase = 'run'; end = now() + LIMIT_S * 1000; fired = new Set(); left = LIMIT_S; lock(false); say('impClockStart', 'alert go'); draw(); }
  function tick() {
    if (phase === 'brief') { left = secs(); if (left <= 0) return startRun(); }
    else if (phase === 'run') {
      left = secs();
      for (const [at, key] of ALERTS) if (!fired.has(key) && left <= at) { fired.add(key); say(key, 'alert'); flash(); } // a clock that was asleep (background tab) catches up with every alert it missed
      if (left <= 0) { phase = 'over'; clearInterval(timer); timer = 0; lock(true); say('impOver', 'alert over'); flash(); onOver?.(); draw(); return; }
    }
    draw();
  }
  // A mistake: the end of the clock moves 5:00 closer. Returns the seconds that are left (0 when that was the end).
  function penalize(sec = PENALTY_S) {
    if (phase !== 'run') return null;
    end -= sec * 1000; clearTimeout(hitT); el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); hitT = setTimeout(() => el.classList.remove('hit'), 1500);
    tick(); return phase === 'run' ? left : 0;
  }
  const stopTimer = () => { clearInterval(timer); timer = 0; };
  btn.onclick = () => { if (phase === 'brief') startRun(); else if (phase === 'over') onRetry?.(); };

  return {
    // The scenario was opened (or restarted): lock the terminal for the 2:00 briefing.
    begin() { stopTimer(); phase = 'brief'; end = now() + BRIEF_S * 1000; left = BRIEF_S; fired = new Set(); lock(true); draw(); timer = setInterval(tick, 250); },
    // Leaving the scenario: the bar disappears and the terminal works normally again.
    cancel() { stopTimer(); clearTimeout(flashT); clearTimeout(hitT); phase = 'off'; el.classList.remove('flash', 'hit'); lock(false); draw(); },
    // The scenario was solved: freezes the clock and returns the seconds that were left.
    stop() { if (phase !== 'run') return null; stopTimer(); left = secs(); phase = 'won'; draw(); return left; },
    penalize, draw, tick, phase: () => phase, remaining: () => left,
  };
}

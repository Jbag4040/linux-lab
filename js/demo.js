/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The decorative terminal on the opening screen. It types a short tour, then a few real commands from the bonus
// scenario (every output below was produced by the lab's own shell), then clears and starts again, forever.
// Nothing here is translated: it is commands and their output. It never shows the way out of the rigged ending.
const PR = 'you@net-lab:~$';
const SCRIPT = [
  ['pwd', ['/home/you']],
  ['ping -c 1 10.0.0.12', ['64 bytes from 10.0.0.12: time=0.4 ms']],
  ['ss -tln', ['LISTEN  0  128  0.0.0.0:22', 'LISTEN  0  511  0.0.0.0:80']],
  ['grep -c CONTACT /var/log/perimeter/*.log', ['/var/log/perimeter/alerts.log:0', '/var/log/perimeter/radar.log:5', '/var/log/perimeter/satellite.log:0']],
  ['echo FALSE ALARM > ~/incident/verdict.txt', []],
  ['sudo pkill -9 spore', []],
  ['sudo kill -9 6661 6660', []],
  ['sudo userdel -r svc-backup', []],
  ['sudo ufw deny from 185.220.101.7', ['Rule added']],
  ['clear', null],
];
const ROWS = 12, TYPE_MS = 42, ECHO_MS = 380, GAP_MS = 760, HOLD_MS = 3400, CLEAR_MS = 1400;
const sleep = ms => new Promise(r => setTimeout(r, ms));

export function startDemo(root, isVisible) {
  const body = root.querySelector('.demobody');
  if (!body) return;
  const mk = html => { const d = document.createElement('div'); d.className = 'dl'; d.innerHTML = html; body.append(d); while (body.children.length > ROWS) body.firstChild.remove(); return d; };
  const prompt = () => mk(`<b class="pr"><span class="pu">you@net-lab:</span>~$</b> <span class="ty"></span><i class="caret"></i>`);
  const out = t => mk('').textContent = t;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (still()) { // no motion: show the end of one tour, as a still picture
    for (const [c, o] of SCRIPT.slice(0, -1)) { const l = prompt(); l.querySelector('.ty').textContent = c; l.querySelector('.caret').remove(); (o || []).forEach(out); }
    prompt(); return;
  }
  (async () => {
    for (;;) {
      body.textContent = '';
      await sleep(500);
      for (const [i, [cmd, res]] of SCRIPT.entries()) {
        while (!isVisible()) await sleep(400);          // rest while the opening screen is hidden
        const line = prompt(), ty = line.querySelector('.ty');
        for (const ch of cmd) { ty.textContent += ch; await sleep(TYPE_MS); }
        await sleep(ECHO_MS);
        line.querySelector('.caret').remove();
        if (res === null) break;
        res.forEach(out);
        await sleep(SCRIPT[i + 1]?.[0] === 'clear' ? HOLD_MS : GAP_MS); // let the last result be read
      }
      body.textContent = '';
      prompt();                                          // an empty prompt, as after `clear`
      await sleep(CLEAR_MS);
    }
  })();
}

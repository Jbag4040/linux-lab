/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Checks the time limit of the Impossible scenario: the timeline (2:00 briefing, 1:30:00 clock, alerts every 10 minutes),
// the alert texts in all 7 languages, and the clock itself driven by a fake time source.
import { createClock, fmt, ALERTS, CLOCK_KEYS, BRIEF_S, LIMIT_S } from '../js/clock.js';
import { LANGS, ui } from '../js/i18n.js';
let bad = 0; const fail = m => { bad++; console.log('FAIL: ' + m); };
const eq = (a, b, m) => { if (a !== b) fail(`${m}: got ${JSON.stringify(a)}, wanted ${JSON.stringify(b)}`); };

eq(fmt(7200), '2:00:00', 'fmt'); eq(fmt(5400), '1:30:00', 'fmt'); eq(fmt(120), '2:00', 'fmt'); eq(fmt(59), '0:59', 'fmt'); eq(fmt(-3), '0:00', 'fmt');
eq(BRIEF_S, 120, 'briefing is 2:00'); eq(LIMIT_S, 5400, 'limit is 1:30:00');
const tens = ALERTS.filter(([at]) => at % 600 === 0).map(a => a[0]);
eq(tens.join(','), '4800,4200,3600,3000,2400,1800,1200,600', 'an alert every 10 minutes, from T-80:00 to T-10:00');
if (ALERTS.some(([at], i) => i && at >= ALERTS[i - 1][0])) fail('alerts must be in falling order');

for (const [code] of LANGS) {
  const u = ui(code);
  for (const k of CLOCK_KEYS) if (u[k] == null || u[k] === '') fail(`${code}: missing ${k}`);
  for (const k of ['clkBrief', 'clkWon', 'doomStats', 'impPen']) if (typeof u[k] !== 'function' || !String(u[k]('1:23', '1:23', '1:23', '1:23')).includes('1:23')) fail(`${code}: ${k} must be a function that shows the time`);
  for (const [at, k] of ALERTS) { // every alert names its own time, the same way in every language
    const label = `[T-${Math.floor(at / 60)}:${String(at % 60).padStart(2, '0')}]`; if (!String(u[k]).startsWith(label)) fail(`${code}: ${k} should start with ${label}`);
  }
}

// The clock, with a fake clock and fake page elements.
const mkEl = () => { const nodes = {}; const n = id => nodes[id] ??= { textContent: '', hidden: false, style: {}, onclick: null }; return { hidden: true, dataset: {}, classList: { s: new Set(), add(c) { this.s.add(c); }, remove(...c) { c.forEach(x => this.s.delete(x)); }, toggle(c, on) { on ? this.s.add(c) : this.s.delete(c); } }, querySelector: id => n(id) , _n: n }; };
let t = 0; const said = [], el = mkEl(), input = { disabled: false, focus() {} }; let retried = 0;
let overs = 0;
const clock = createClock({ el, input, ui: () => ui('en'), say: (k, cls) => said.push(k), onRetry: () => retried++, onOver: () => overs++, now: () => t });
const adv = s => { t += s * 1000; clock.tick(); };
eq(el.hidden, true, 'bar hidden before the scenario'); eq(input.disabled, false, 'terminal usable before');
clock.begin();
eq(clock.phase(), 'brief', 'phase after begin'); eq(input.disabled, true, 'terminal locked during the briefing'); eq(el.hidden, false, 'bar visible');
eq(el.querySelector('#clkmsg').textContent, ui('en').clkBrief('2:00'), 'briefing message');
adv(60); eq(clock.phase(), 'brief', 'still briefing at 1:00'); eq(el.querySelector('#clkmsg').textContent, ui('en').clkBrief('1:00'), 'briefing at 1:00');
adv(60); eq(clock.phase(), 'run', 'the main clock starts when the briefing ends'); eq(input.disabled, false, 'terminal unlocked'); eq(said[0], 'impClockStart', 'start message'); eq(clock.remaining(), LIMIT_S, 'full time');
eq(el.querySelector('#clktime').textContent, '1:30:00', 'clock text');
adv(599); eq(said.length, 1, 'no alert before 10 minutes have passed'); adv(1); eq(said[1], 'impA80', 'first alert after 10 minutes'); eq(clock.remaining(), 4800, 'T-80:00');
for (let i = 0; i < 6; i++) adv(600);
eq(said.filter(k => /^impA\d+$/.test(k)).join(','), 'impA80,impA70,impA60,impA50,impA40,impA30,impA20', 'one alert every 10 minutes');
adv(600); eq(said.at(-1), 'impA10', 'T-10:00 warning'); eq(el.classList.s.has('crit'), true, 'red under 10 minutes');
adv(300); eq(said.at(-1), 'impA5', 'T-5:00'); adv(240); eq(said.at(-1), 'impA1', 'T-1:00');
adv(59); eq(clock.phase(), 'run', 'one second left'); adv(1); eq(clock.phase(), 'over', 'time is up'); eq(said.at(-1), 'impOver', 'game over message'); eq(input.disabled, true, 'terminal locked when time is up');
eq(overs, 1, 'the doomsday screen is called once'); eq(el.querySelector('#clkmsg').textContent, ui('en').clkOver, 'time-up text'); el.querySelector('#clkbtn').onclick(); eq(retried, 1, 'Try again restarts');
// solved in time
said.length = 0; clock.begin(); adv(120); adv(1500); const r = clock.stop(); eq(r, LIMIT_S - 1500, 'stop returns the seconds that were left'); eq(clock.phase(), 'won', 'frozen when solved');
adv(3000); eq(said.filter(k => k === 'impOver').length, 0, 'no game over after solving');
// mistakes: -5:00 each, and a mistake that uses up the rest of the time ends the game
said.length = 0; clock.begin(); adv(120); adv(600); eq(clock.remaining(), LIMIT_S - 600, 'ten minutes in');
eq(clock.penalize(), LIMIT_S - 900, 'a mistake takes 5:00 off the clock'); eq(clock.remaining(), LIMIT_S - 900, 'the clock shows it'); eq(el.classList.s.has('hit'), true, 'the bar reacts');
eq(said.filter(k => /^impA/.test(k)).join(','), 'impA80', 'no new alert yet');
eq(clock.penalize(), LIMIT_S - 1200, 'a second mistake'); eq(said.filter(k => /^impA/.test(k)).join(','), 'impA80,impA70', 'a penalty that skips past an alert time triggers that alert'); adv(1); eq(clock.remaining(), LIMIT_S - 1201, 'and time goes on from there');
const o = overs; eq(clock.penalize(LIMIT_S), 0, 'a mistake that takes all the time left'); eq(clock.phase(), 'over', 'ends the game'); eq(overs, o + 1, 'with the doomsday screen'); eq(clock.penalize(), null, 'no penalty when the clock is not running');
// skipping the briefing, a sleeping tab catching up, and cancelling
said.length = 0; clock.begin(); el.querySelector('#clkbtn').onclick(); eq(clock.phase(), 'run', 'Start now skips the briefing');
adv(1850); eq(said.filter(k => /^impA/.test(k)).join(','), 'impA80,impA70,impA60', 'a tab that was asleep still gets the alerts it missed, in order');
clock.cancel(); eq(clock.phase(), 'off', 'cancel'); eq(el.hidden, true, 'bar hidden again'); eq(input.disabled, false, 'terminal usable again'); const n = said.length; adv(4000); eq(said.length, n, 'nothing after cancel');
clock.begin(); clock.cancel();
console.log(`clock: ${CLOCK_KEYS.length} texts x ${LANGS.length} languages, ${ALERTS.length} alerts, ${bad} problems`);
process.exit(bad ? 1 : 0);

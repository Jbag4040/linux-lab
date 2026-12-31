/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The window with a real Linux machine. It talks to the lab host in labserver/, and to the account server only for
// permission. The simulated terminal of the lessons is a separate thing and keeps working whatever happens here.
import { LAB_BASE } from './config.js?v=20261231003727';
import { tl } from './i18n-labs.js?v=20261231003727';

export function createRealLab({ button, auth, lang }) {
  if (!LAB_BASE) { button.remove(); return { show() {} }; }
  const t = k => tl(lang(), k);
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  let ui = null, lab = null, ws = null, term = null, fit = null, clock = null, tries = 0, run = 0, tok = null, mute = false; // `run` rises whenever the window closes, so late answers are ignored

  // ---- talking to the two servers
  async function token() { if (tok && tok.expires - Date.now() > 30000) return tok.token; tok = await auth.lab('token'); return tok.token; }
  async function call(path, method = 'GET', open = false) {
    let r; const bearer = open ? null : await token();
    try { r = await fetch(LAB_BASE + path, { method, cache: 'no-store', signal: AbortSignal.timeout(20000), headers: bearer ? { authorization: 'Bearer ' + bearer } : {} }); } catch { throw Object.assign(new Error('hostOff'), { code: 'hostOff' }); }
    const d = await r.json().catch(() => ({ error: 'hostOff' })); // a tunnel without a host behind it answers with an HTML page
    if (!r.ok) { if (r.status === 401) tok = null; throw Object.assign(new Error(d.error), { code: d.error }); } return d;
  }

  // ---- the window
  function build() {
    const h = el('h2'), left = el('span', { className: 'left' }), reset = el('button', { type: 'button' }), end = el('button', { type: 'button' }), close = el('button', { type: 'button' });
    const text = el('p'), act = el('button', { type: 'button' }), msg = el('div', { className: 'msg' }, text, act), scr = el('div', { className: 'scr', hidden: true }), box = el('dialog', { className: 'rlab' }, el('header', {}, h, left, reset, end, close), msg, scr);
    text.setAttribute('role', 'status'); box.setAttribute('aria-label', t('title')); document.body.append(box);
    close.onclick = () => box.close(); box.addEventListener('close', stop);
    box.addEventListener('cancel', e => { if (!scr.hidden) e.preventDefault(); }); // Esc belongs to vim while the terminal is open
    reset.onclick = () => sure(reset, 'reset', async () => { const id = lab.id; drop(); say('starting'); lab = (await call(`/labs/${id}/reset`, 'POST')).lab; await connect(); });
    end.onclick = () => sure(end, 'end', async () => { const id = lab.id; drop(); await call(`/labs/${id}`, 'DELETE'); lab = null; say('ended', 'start', begin); });
    ui = { box, h, left, reset, end, close, text, act, msg, scr };
  }
  // Two clicks for the buttons that delete everything; a browser confirm() would steal the focus from the terminal.
  function sure(b, key, f) { if (b.dataset.sure) { delete b.dataset.sure; b.textContent = t(key); guard(f); return; } b.dataset.sure = '1'; b.textContent = t('sure'); setTimeout(() => { if (b.dataset.sure) { delete b.dataset.sure; b.textContent = t(key); } }, 4000); }
  function say(key, label = null, f = null) { ui.scr.hidden = true; ui.msg.hidden = false; ui.reset.hidden = ui.end.hidden = true; ui.left.textContent = ''; clearInterval(clock); ui.text.textContent = t(key); ui.act.hidden = !label; if (label) { ui.act.textContent = t(label); ui.act.onclick = () => guard(f); } }
  const KNOWN = ['hostOff', 'offline', 'labWait', 'labSuspended', 'labOff', 'full', 'start', 'tooMany', 'session', 'noLab'];
  async function guard(f) { const mine = run; try { await f(); } catch (e) { if (mine !== run) return; console.warn('real lab:', e.code ?? e); const k = KNOWN.includes(e.code) ? e.code : 'problem'; say(k === 'start' ? 'startErr' : k, ['labSuspended', 'labOff', 'labWait', 'session'].includes(k) ? null : 'again', look); } }

  // ---- the way to a terminal: permission, host, machine, connection
  async function look() {
    const mine = run; say('checking'); const a = await auth.lab('access', 'GET'); if (mine !== run) return;
    if (a.status === 'none') return say('ask', 'askBtn', async () => { await auth.lab('request'); say('labWait'); });
    if (a.status === 'requested') return say('labWait'); if (a.status === 'suspended') return say('labSuspended');
    await call('/health', 'GET', true); lab = (await call('/labs/mine')).lab; if (mine !== run) return;
    if (lab) return connect(); say('ready', 'start', begin);
  }
  async function begin() { const mine = run; say('starting'); try { lab = (await call('/labs', 'POST')).lab; } catch (e) { if (e.code !== 'exists') throw e; lab = (await call('/labs/mine')).lab; } if (mine === run) await connect(); }
  async function connect() {
    const mine = run, id = lab.id;
    if (!term) {
      if (!document.getElementById('xtermcss')) document.head.append(el('link', { id: 'xtermcss', rel: 'stylesheet', href: new URL('../vendor/xterm/xterm.css', import.meta.url).href }));
      const [{ Terminal }, { FitAddon }] = await Promise.all([import('../vendor/xterm/xterm.js'), import('../vendor/xterm/addon-fit.js')]); if (mine !== run) return;
      term = new Terminal({ cursorBlink: true, fontSize: 14, scrollback: 3000, fontFamily: 'ui-monospace,SFMono-Regular,Menlo,Consolas,monospace', theme: { background: '#0A101C', foreground: '#DCE6F5', cursor: '#34D3B0' }, screenReaderMode: false });
      fit = new FitAddon(); term.loadAddon(fit); ui.scr.hidden = false; term.open(ui.scr);
      term.onData(d => { if (!mute) for (let i = 0; i < d.length; i += 4000) send({ t: 'in', d: d.slice(i, i + 4000) }); }); term.onResize(({ cols, rows }) => send({ t: 'size', c: cols, r: rows }));
      new ResizeObserver(() => { if (ui && !ui.scr.hidden) try { fit.fit(); } catch { /* the window is just closing */ } }).observe(ui.scr);
    }
    const { ticket } = await call(`/labs/${id}/ticket`, 'POST'); if (mine !== run) return;
    const s = ws = new WebSocket(LAB_BASE.replace(/^http/, 'ws') + '/terminal'); s.binaryType = 'arraybuffer'; let why = null;
    s.onopen = () => s.send(JSON.stringify({ t: 'ticket', ticket }));
    s.onmessage = e => { if (typeof e.data !== 'string') { const old = mute; return term.write(new Uint8Array(e.data), () => { if (old) mute = false; }); } const x = JSON.parse(e.data); if (x.t === 'end') { why = x.why; return; } if (x.t !== 'ready') return; tries = 0; lab = x; mute = !!x.replay; term.reset(); // old output can contain questions from programs like vim; answering them again would type into the shell
      ui.msg.hidden = true; ui.scr.hidden = false; ui.reset.hidden = ui.end.hidden = false; tick(); clearInterval(clock); clock = setInterval(tick, 1000); fit.fit(); send({ t: 'size', c: term.cols, r: term.rows }); term.focus(); };
    s.onclose = () => { if (ws !== s) return; ws = null; if (why === 'moved') return say('moved', 'here', look); if (why) { lab = null; return say(['idle', 'expired'].includes(why) ? why : why === 'admin' ? 'admin' : 'ended', 'start', begin); } if (++tries > 5) return guard(async () => { tries = 0; throw Object.assign(new Error(), { code: 'hostOff' }); }); say('lost'); setTimeout(() => { if (mine === run && !ws) guard(look); }, 600 * 2 ** tries); };
  }
  const send = o => { if (ws?.readyState === 1) ws.send(JSON.stringify(o)); };
  const tick = () => { const s = Math.max(0, Math.round((lab?.expires - Date.now()) / 1000)) || 0; ui.left.textContent = `${t('left')} ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  function drop() { const s = ws; ws = null; s?.close(); clearInterval(clock); }
  function stop() { run++; tries = 0; drop(); term?.dispose(); term = fit = null; ui.scr.replaceChildren(); tok = null; } // the machine keeps running until its time is up, so closing the window loses nothing

  button.onclick = () => { if (!ui) build(); ui.h.textContent = t('title'); ui.reset.textContent = t('reset'); ui.end.textContent = t('end'); ui.close.textContent = t('close'); ui.box.showModal(); guard(look); };
  return { show(on) { button.hidden = !on; button.textContent = t('open'); if (!on && ui?.box.open) ui.box.close(); } };
}

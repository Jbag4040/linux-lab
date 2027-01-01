/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// "Something is wrong here": a learner tells the owner about a mistake, without an account and without a name. Only the
// lesson, the language, the version and the text are sent. The receiving end is worker/src/reports.js.
import { API_BASE } from './config.js?v=20270101053915';
import { VERSION } from './version.js?v=20270101053915';
import { esc } from './pages.js?v=20270101053915';
const KINDS = ['wrong', 'broken', 'unclear', 'translation', 'other'];
/** P: the texts of the page; about: { id, title, lang, kind } */
export function report(P, about) {
  const d = document.createElement('dialog'), t = P.rep; d.className = 'rdlg'; d.setAttribute('aria-labelledby', 'rph');
  d.innerHTML = `<h2 id="rph">${esc(t.btn)}</h2>${about.title ? `<p><b>${esc(about.title)}</b></p>` : ''}<p>${esc(t.text)}</p><label for="rpk">${esc(t.kind)}</label><select id="rpk">${KINDS.map((k, i) => `<option value="${k}"${k === about.kind ? ' selected' : ''}>${esc(t.kinds[i])}</option>`).join('')}</select>
  <label for="rpt">${esc(about.kind === 'translation' ? t.better : t.what)}</label><textarea id="rpt" rows="5" maxlength="1000"></textarea><p id="rpm" role="status"></p><p class="wbtn"><button type="button" class="wquiet" id="rpc">${esc(t.cancel)}</button><button type="button" class="wmain" id="rps">${esc(t.send)}</button></p>`;
  document.body.append(d); d.addEventListener('close', () => d.remove()); d.showModal(); const $ = i => d.querySelector('#' + i), say = m => { $('rpm').textContent = m; }; $('rpt').focus(); $('rpc').onclick = () => d.close();
  $('rps').onclick = async () => {
    const text = $('rpt').value.trim(); if (text.length < 4) { say(t.short); $('rpt').focus(); return; } $('rps').disabled = true; say(t.sending);
    try { const r = await fetch(API_BASE + '/api/report', { method: 'POST', headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout?.(9000), body: JSON.stringify({ lab: 'linux', item: about.id, lang: about.lang, kind: $('rpk').value, version: String(VERSION), text }) }); if (!r.ok) throw new Error(String(r.status)); $('rps').hidden = true; $('rpt').disabled = true; $('rpc').textContent = t.close; say(t.thanks); }
    catch (e) { $('rps').disabled = false; say(e.message === '429' ? t.many : t.fail); }
  };
}

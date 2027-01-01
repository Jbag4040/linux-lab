/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Checks that nothing in the UI silently renders blank or "undefined" in a non-English language, by comparing
// each language's keys against English rather than opening a browser.
import { LANGS, ui } from '../js/i18n.js';
import { chapters } from '../js/chapters.js';
import { tr, trb, trq, trr, trw, loadTexts, TEXT_LANGS } from '../js/i18n-texts.js';
import { serverChapters } from '../js/servercourse.js';
import { trs, loadServer, SERVER_LANGS } from '../js/i18n-server.js';

let bad = 0;
const en = ui('en');
// The long texts come one language at a time. Every lesson needs its title, its task and its explanation in each of them.
for (const l of TEXT_LANGS) {
  if (!await loadTexts(l)) { bad++; console.log('FAIL', l, 'cannot be loaded'); continue; }
  for (const c of chapters) for (const i of c.items) if (!i.reading) { if (!tr(i.id, 'title', l)) { bad++; console.log('FAIL', l, i.id, 'has no title'); } if (!i.mc && !trb(i.id, l)) { bad++; console.log('FAIL', l, i.id, 'has no explanation'); } for (const q of i.questions ?? []) if (!trq(q.id, l)?.s || trw(q.id, l)?.length !== 4) { bad++; console.log('FAIL', l, q.id, 'is not translated'); } }
}

for (const [code] of LANGS) {
  if (code === 'en') continue;
  const u = ui(code);
  for (const key of Object.keys(en)) {
    if (!(key in u)) { bad++; console.log('FAIL', code, 'missing UI key', key); }
  }
}

// Every chapter needs a title in every language (falls back to English, but the fallback should be rare, not universal).
for (const c of chapters) {
  for (const [code] of LANGS) {
    if (!c.title[code] && !c.title.en) { bad++; console.log('FAIL', c.id, 'has no title at all'); }
  }
}

// Readings: every one needs a title and a body in every language, with the same number of paragraphs as
// the English original, so a half-finished translation cannot quietly ship as a truncated page.
const paras = t => String(t).split('\n\n').filter(x => x.trim()).length;
const ticks = t => [...String(t).matchAll(/`([^`]+)`/g)].map(m => m[1]);
const readings = chapters.flatMap(c => c.items).filter(x => x.reading);
let rChecked = 0;
for (const x of readings) {
  for (const [code] of LANGS) {
    if (code === 'en') continue;
    const t = trr(x.id, code);
    rChecked++;
    if (!t) { bad++; console.log('FAIL reading', x.id, 'has no', code, 'translation'); continue; }
    if (!t.t || !String(t.t).trim()) { bad++; console.log('FAIL reading', x.id, code, 'has no title'); }
    if (!t.b || !String(t.b).trim()) { bad++; console.log('FAIL reading', x.id, code, 'has no body'); continue; }
    const want = paras(x.body), got = paras(t.b);
    if (got !== want) { bad++; console.log('FAIL reading', x.id, code, `has ${got} paragraphs, English has ${want}`); }
    // Commands, flags and paths are never translated: a learner who follows a reading and types a
    // translated filename would create the wrong file and fail the lesson that comes after it.
    const enCode = [...new Set(ticks(x.body))].sort(), trCode = [...new Set(ticks(t.b))].sort();
    const missing = enCode.filter(c => !trCode.includes(c)), extra = trCode.filter(c => !enCode.includes(c));
    if (missing.length || extra.length) {
      bad++;
      console.log('FAIL reading', x.id, code, 'code spans differ from English |',
        'missing:', missing.join(' ') || '-', '| translated:', extra.join(' ') || '-');
    }
  }
}

// The Server Administration course: every lesson in every language, with the same shape, commands and numbers as the English text.
const plain = s => String(s ?? '').replace(/<\/?code>/g, '`').replace(/<\/?b>/g, '**'), all = s => ticks(plain(s)).sort().join('\n');
const shape = s => plain(s).split('\n\n').map(x => x.startsWith('## ') ? 'h' : x.startsWith('- ') ? 'l' + x.split('\n').length : 'p').join();
const nums = s => new Set((plain(s).replace(/`[^`]*`/g, '').replace(/(\d)[.,\s](?=\d{3}\b)/g, '$1').match(/\d{2,}/g)) ?? []);
const own = { th: /[\u0E00-\u0E7F]/, ja: /[\u3040-\u30FF]/, zh: /[\u4E00-\u9FFF]/ };
const lessons = serverChapters.flatMap(c => c.items);
let sChecked = 0;
for (const code of LANGS.map(l => l[0]).filter(c => c !== 'en')) {
  const no = (id, m) => { bad++; console.log('FAIL server course', code, id, m); };
  if (!SERVER_LANGS.includes(code) || !await loadServer(code)) { no('-', 'has no file'); continue; }
  for (const c of serverChapters) if (!c.title[code]) no(c.id, 'chapter has no title');
  for (const x of lessons) {
    const t = trs(x.id, code); sChecked++;
    if (!t?.t?.trim() || !t.b?.trim()) { no(x.id, 'has no translation'); continue; }
    if (!!x.task !== !!t.k || (x.tasks?.length ?? 0) !== (t.g?.length ?? 0)) { no(x.id, 'task or goals are missing'); continue; }
    if (shape(x.body) !== shape(t.b)) no(x.id, `paragraphs ${shape(t.b)}, English ${shape(x.body)}`);
    // A conversation: who is speaking, and for every step the sentence and three answers with a reaction and a note
    if (x.talk) {
      const s = t.s, flat = [t.w, ...(s ?? []).flat(2)], texts = [x.talk.who, ...x.talk.steps.flatMap(p => [p.say, ...p.opts.flatMap(o => [o.t, o.re, o.note])])];
      if (!t.w || s?.length !== x.talk.steps.length || s.some(p => p.length !== 4 || p.slice(1).some(o => o.length !== 3))) { no(x.id, 'the conversation has another shape than in English'); continue; }
      flat.forEach((f, i) => { if (typeof f !== 'string' || !f.trim()) no(x.id, 'an empty sentence in the conversation'); else { if (own[code] && i && f.length > 12 && !own[code].test(f)) no(x.id, 'not translated: ' + f); if (f === texts[i] && f.length > 24) no(x.id, 'still English: ' + f); for (const n of nums(texts[i])) if (!nums(f).has(n)) no(x.id, `the number ${n} is missing in: ${f}`); } });
    }
    const pairs = [['title', x.title, t.t], ['body', x.body, t.b], ['task', x.task, t.k], ...(x.tasks ?? []).map((g, i) => ['goal ' + (i + 1), g.text, t.g[i]])];
    for (const [w, a, b] of pairs) {
      if (all(a) !== all(b)) no(x.id, w + ': the commands differ from the English text');
      if ((plain(a).match(/\*\*/g) ?? []).length !== (plain(b).match(/\*\*/g) ?? []).length) no(x.id, w + ': bold differs');
      if (b && own[code] && !own[code].test(b)) no(x.id, w + ' is not translated');
      if (b && a === b && w !== 'title') no(x.id, w + ' is still English');
    }
    const have = nums(pairs.map(p => p[2]).join(' ')); for (const n of nums(pairs.map(p => p[1]).join(' '))) if (!have.has(n)) no(x.id, `the number ${n} is missing`);
  }
}

// Two exercises ask for a message in the learner's own words, so they must accept every language and still refuse bad answers.
const SALES = {
  en: 'The shop has been down since 14:10 and customers cannot order right now. We are restoring the last working version. The next update comes at 14:45.',
  es: 'La tienda está caída desde las 14:10 y los clientes no pueden comprar. Estamos recuperando la última versión que funcionaba. Próxima novedad a las 14:45.',
  de: 'Der Shop ist seit 14:10 Uhr nicht erreichbar, Kunden können nicht bestellen. Wir stellen die letzte funktionierende Version wieder her. Nächste Nachricht um 14:45 Uhr.',
  la: 'Taberna ab hora 14:10 clausa est et clientes emere non possunt. Ultimam versionem quae operabatur restituimus. Proximus nuntius hora 14:45 veniet.',
  th: 'ร้านค้าใช้งานไม่ได้ตั้งแต่ 14:10 ลูกค้ายังสั่งซื้อไม่ได้ เรากำลังนำเวอร์ชันล่าสุดที่ใช้ได้กลับมา จะแจ้งข่าวอีกครั้งเวลา 14:45',
  ja: 'ショップは14:10から止まっていて、お客様は注文できません。最後に動いていた版に戻しています。次の連絡は14:45です。',
  zh: '商店从14:10起无法使用，客户现在不能下单。我们正在恢复上一个正常的版本。下一次消息在14:45发出。',
};
const explain = lessons.find(x => x.id === 'pr-explain'), sales = lessons.find(x => x.id === 'pr-sc-oncall').tasks.find(g => /sales team/.test(g.text));
const view = t => ({ read: () => t });
for (const [code, t] of Object.entries(SALES)) for (const [w, check] of [['pr-explain', explain.check], ['pr-sc-oncall', sales.check]]) {
  if (!check(view(t))) { bad++; console.log('FAIL', w, 'refuses a good message in', code); }
  if (check(view(t + ' nginx')) || check(view(t.slice(0, 9))) || check(view(t.repeat(6)))) { bad++; console.log('FAIL', w, 'accepts a bad message in', code); }
}
for (const [code, t] of Object.entries(SALES)) if (explain.check(view(t.replace('14:45', '')))) { bad++; console.log('FAIL pr-explain accepts a message without a time in', code); }

console.log(`i18n: ${sChecked} server lessons compared with English, ${bad} problems`);
console.log(`i18n: ${LANGS.length} languages checked, ${readings.length} readings x ${LANGS.length - 1} translations, ${bad} problems`);
process.exit(bad ? 1 : 0);

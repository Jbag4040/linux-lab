/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The whole program in a real browser, without an account: opens every lesson in English and in one other language,
// solves the server course and the practice scenarios through the page itself, and looks for errors and for text that
// does not fit.   node tests/browser.mjs [chromium|firefox|webkit|phone] [pattern]
// Needs Playwright (npx playwright install). It is not a part of npm test; .github/workflows/tests.yml runs it.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
import { chapters } from '../js/chapters.js'; import { serverChapters } from '../js/servercourse.js'; import { practiceChapters } from '../js/practice.js'; import { LANGS } from '../js/i18n.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), require = createRequire(import.meta.url), pw = require(process.env.PLAYWRIGHT ?? 'playwright');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml' };
const server = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/\/$/, '/index.html')); if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404).end(); return; } r.writeHead(200, { 'content-type': TYPES[path.extname(f)] ?? 'application/octet-stream' }).end(fs.readFileSync(f)); });
await new Promise(ok => server.listen(0, '127.0.0.1', ok)); const U = `http://127.0.0.1:${server.address().port}/`;
const [, , what = 'chromium', pattern = '.'] = process.argv, phone = what === 'phone', engine = phone ? 'webkit' : what, re = new RegExp(pattern);
const b = await pw[engine].launch(process.env.CHROME ? { executablePath: process.env.CHROME, args: ['--no-sandbox'] } : {}), cx = await b.newContext({ ...(phone ? pw.devices['iPhone 13'] : { viewport: { width: 1440, height: 900 } }), reducedMotion: 'reduce' }), p = await cx.newPage(); p.setDefaultTimeout(8000);
// The account server is not a part of this test: every request to another host is answered with nothing
await cx.route(u => u.origin !== new URL(U).origin, r => r.fulfill({ status: 503, headers: { 'access-control-allow-origin': '*' }, body: '' }));
const err = []; let cur = 'start'; const bad = t => err.push(`${cur}: ${t}`);
p.on('console', m => m.type() === 'error' && !/503|CORS|access control/i.test(m.text()) && bad(m.text())); p.on('pageerror', e => bad('crash ' + e.message)); p.on('response', r => r.status() >= 400 && r.url().startsWith(U) && bad(r.status() + ' ' + r.url()));
const wide = () => p.evaluate(() => document.documentElement.scrollWidth - innerWidth), onTerm = () => p.evaluate(() => document.body.classList.contains('termpane'));
const pane = async t => { if (!phone) return; for (let i = 0; i < 4; i++) { if (await onTerm() === (t === 'term')) return; await p.click(t === 'term' ? '#tabTerm' : '#tabLesson', { timeout: 3000 }).catch(() => {}); } bad(`the ${t} tab does not open`); };
const MODES = [['tutorial', chapters, '#modeTutorial', 'linuxlab-chapter'], ['server', serverChapters, '#modeServer', 'linuxlab-schapter'], ['practice', practiceChapters, '#modeScenarios', 'linuxlab-pchapter']];
const cmds = h => [...h.split(/\((?:or|oder|o|vel)\b/)[0].matchAll(/`([^`]+)`/g)].map(m => m[1]), others = LANGS.map(l => l[0]).filter(l => l !== 'en');
const gaps = async () => { const t = await p.innerText('#lesson'); if (/undefined|\[object|NaN/.test(t)) bad('a gap in the text'); const w = await wide(); if (w > 1) bad(`${w} px wider than the screen`); };
let pages = 0, done = 0, need = 0;

for (const h of ['', 'employers', 'sample', 'record', 'guide/1', 'guide/2', 'guide/3', 'interview', 'exams', 'translate/1', 'translate/12', 'translate/26']) for (const l of h ? ['en', 'de', 'th', 'ja'] : ['en']) { cur = `page ${h || 'start'} ${l}`; await p.goto(U); await p.evaluate(l => localStorage.setItem('linuxlab-lang', l), l); await p.goto(U + '?' + l + '#' + h); await p.waitForSelector(h ? '#page h2' : '#modeTutorial'); pages++; const w = await wide(); if (w > 1) bad(`${w} px wider than the screen`); }

for (const [mode, course, button, key] of MODES) for (const ch of course) {
  if (ch.bonus || !ch.items.some(i => re.test(i.id))) continue; cur = ch.id;
  const mine = new Set(mode === 'tutorial' ? [] : ch.items.filter(i => !i.reading && !i.mc && !i.exam).map(i => i.id)), known = course.flatMap(c => c.items).map(i => i.id).filter(i => !mine.has(i));
  await p.goto(U); await p.evaluate(([k, id, known, practice]) => { localStorage.clear(); localStorage.setItem('linuxlab-lang', 'en'); localStorage.setItem(k, id); localStorage.setItem(practice ? 'linuxlab-practice:guest' : 'linuxlab-progress:guest', JSON.stringify(known)); }, [key, ch.id, known, mode === 'practice']);
  await p.goto(U + '?' + ch.id); await p.click(button); await p.click('#guestgo'); await p.waitForSelector('#app:not([hidden]) #lesson h2');
  for (const [n, it] of ch.items.entries()) {
    if (!re.test(it.id)) continue; cur = it.id; pages++;
    try {
      await p.evaluate(([c, n]) => { const d = [...document.querySelectorAll('#nav details')][c]; d.open = true; d.querySelectorAll('button')[n].click(); }, [course.indexOf(ch), n]);
      await p.waitForFunction(([c, n]) => [...document.querySelectorAll('#nav details')][c].querySelectorAll('button')[n].hasAttribute('aria-current'), [course.indexOf(ch), n]); await gaps();
      if (mine.has(it.id)) {
        need++;
        if (it.talk) { await pane('lesson'); for (const s of it.talk.steps) { const o = s.opts.findIndex(o => o.v === 2), k = await p.locator('.bub.me').count(); await p.click(`.say[data-k="${o}"]`); await p.waitForFunction(k => document.querySelectorAll('.bub.me').length > k, k); } if ((await p.locator('.bub p').allTextContents()).some(x => !x.trim() || x.trim() === 'undefined')) bad('an empty speech bubble'); }
        const solved = () => p.evaluate(([id, k]) => JSON.parse(localStorage.getItem(k) ?? '[]').includes(id), [it.id, mode === 'practice' ? 'linuxlab-practice:guest' : 'linuxlab-progress:guest']);
        const list = it.solution ?? it.stageHints?.flatMap(h => cmds(h.at(-1))) ?? [];
        if (list.length) { await pane('term'); for (const c of list) { if (phone && await solved()) break; /* a solved task takes a phone back to the lesson */ await p.fill('#in', c.replaceAll('{user}', 'guest')); await p.press('#in', 'Enter'); } }
        if (it.ticket) { await pane('lesson'); await p.click('#tkhand'); await p.waitForSelector('#tkv'); }
        if (await solved()) done++; else bad('not solved'); await pane('lesson');
      }
      const l = others[pages % others.length]; await p.evaluate(l => { const s = document.querySelector('select#lang, #lang select, select'); s.value = l; s.dispatchEvent(new Event('change', { bubbles: true })); }, l); await p.waitForFunction(l => document.documentElement.lang.startsWith(l), l); await p.waitForTimeout(40); cur = `${it.id} ${l}`; await gaps();
      await p.evaluate(() => { const s = document.querySelector('select#lang, #lang select, select'); s.value = 'en'; s.dispatchEvent(new Event('change', { bubbles: true })); }); await p.waitForFunction(() => document.documentElement.lang.startsWith('en'));
    } catch (e) { bad('stopped: ' + e.message.split('\n')[0]); }
  }
}
if (pattern === '.') { cur = 'work record'; await p.goto(U + '?r#record'); await p.waitForSelector('.jobs li'); const n = await p.locator('.jobs li').count(), tier = practiceChapters.filter(c => !c.bonus).flatMap(c => c.items).length; if (n !== tier) bad(`shows ${n} scenarios, ${tier} are solved`); }
// The daily review, the short test, and a report about a mistake
if (pattern === '.' || pattern === 'extras') {
  const reports = []; await cx.route('**/api/report', r => { const q = r.request(); if (q.method() === 'POST') reports.push(JSON.parse(q.postData())); return r.fulfill({ status: q.method() === 'POST' ? 201 : 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }, contentType: 'application/json', body: '{"ok":true}' }); });
  const srv = id => serverChapters.flatMap(c => c.items).find(i => i.id === id), get = k => p.evaluate(k => JSON.parse(localStorage.getItem(k) ?? 'null'), k), solve = async it => { await pane('term'); for (const c of it.solution) { if (await p.locator('.okline').count()) break; await p.fill('#in', c); await p.press('#in', 'Enter'); } await pane('lesson'); await p.waitForSelector('.okline'); };
  const titled = t => p.waitForFunction(t => document.querySelector('#lesson h2')?.textContent.includes(t), t.replace(/[`*]/g, ''));
  try {
    cur = 'daily review'; await p.goto(U); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('linuxlab-lang', 'en'); localStorage.setItem('linuxlab-progress:guest', '["dp-first","sa-storage"]'); }); await p.goto(U + '?rv'); await p.waitForSelector('#lrev:not([hidden])'); await p.click('#lrev'); await titled(srv('dp-first').title); await solve(srv('dp-first')); await p.click('#rvnext'); await titled(srv('sa-storage').title); await p.click('#rvpeek'); await solve(srv('sa-storage')); await p.click('#rvnext'); await p.waitForSelector('.rvlist');
    const v = await get('linuxlab-review:guest'); if (v?.['dp-first']?.[0] !== 1 || v?.['sa-storage']?.[0] !== 0) bad('wrong plan ' + JSON.stringify(v)); if (await wide() > 1) bad('wider than the screen'); await p.click('#rvend'); await p.waitForSelector('#modesel:not([hidden])'); await p.waitForFunction(() => document.querySelector('#lrev').hidden);
    cur = 'short test'; await p.evaluate(() => { localStorage.clear(); localStorage.setItem('linuxlab-lang', 'en'); localStorage.setItem('linuxlab-schapter', 'srv-security'); }); await p.goto(U + '?sk'); await p.click('#modeServer'); await p.click('#guestgo'); await p.click('#skipch');
    for (let i = 0; i < 3; i++) { await p.waitForFunction(i => document.querySelector('#lesson .pmeta')?.textContent.includes(` ${i} `) && !document.querySelector('.okline'), i + 1); const t = await p.textContent('#lesson h2'), it = serverChapters.find(c => c.id === 'srv-security').items.find(x => x.title.replace(/[`*]/g, '') === t); await solve(it); await p.click('#rvnext'); }
    await p.waitForSelector('.okline'); const D = await get('linuxlab-progress:guest'); if (!serverChapters.find(c => c.id === 'srv-security').items.filter(x => !x.reading).every(x => D.includes(x.id))) bad('the chapter is not done'); if (!await p.locator('.okline').count()) bad('does not say that it is passed');
    cur = 'report'; await p.click('.wrongbtn'); await p.click('#rps'); if (!await p.textContent('#rpm')) bad('an empty report is not explained'); await p.fill('#rpt', 'The task says something else.'); await p.click('#rps'); await p.waitForFunction(() => document.querySelector('#rps').hidden); if (reports.length !== 1 || reports[0].lab !== 'linux' || Object.keys(reports[0]).length !== 6) bad('wrong content ' + JSON.stringify(reports)); await p.click('#rpc');
    cur = 'ticket'; await p.evaluate(() => { localStorage.clear(); localStorage.setItem('linuxlab-lang', 'en'); localStorage.setItem('linuxlab-pchapter', 'tickets-1'); localStorage.setItem('linuxlab-practice:guest', JSON.stringify([])); }); await p.goto(U + '?tk'); await p.click('#modeScenarios'); await p.click('#guestgo'); await p.evaluate(() => { const d = [...document.querySelectorAll('#nav details')][4]; d.open = true; d.querySelectorAll('button')[0].click(); }); await p.waitForSelector('#tkhand'); await p.click('#tkhand'); await p.waitForSelector('.tkv.fail'); if (await p.locator('.exam li.no').count() < 1) bad('a missing expectation is not marked'); await p.click('#tkbegin'); await p.click('#tksol'); await p.click('#tksol'); await p.waitForSelector('pre.tksol'); if (await p.locator('#tkhand').count()) bad('the work can be handed in after the solution was shown'); await p.click('#restart'); await p.waitForSelector('#tkhand');
  } catch (e) { bad('stopped: ' + e.message.split('\n')[0]); }
}
console.log(`${what} ${b.version()}: ${pages} pages, ${done} of ${need} tasks solved through the page, ${err.length} problems`); for (const e of [...new Set(err)].slice(0, 25)) console.log('  ' + e);
await b.close(); server.close(); process.exit(err.length || done !== need ? 1 : 0);

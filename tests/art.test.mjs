/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The artwork: every lesson has a plate that was chosen for it, no two plates are the same, two in a row never have the
// same subject, a plate looks the same on every visit, and the colors of the interface are readable in both themes.
import fs from 'node:fs';
const js = new URL('../js/', import.meta.url), v = fs.readFileSync(new URL('../index.html', js), 'utf8').match(/app\.js(\?v=\d+)/)[1];
const { paint, PLATES, INKS } = await import(new URL('art.js' + v, js)), { plateOf, PLATE_OF, INK_OF } = await import(new URL('art-map.js' + v, js));
const { chapters } = await import(new URL('chapters.js' + v, js)), { serverChapters } = await import(new URL('servercourse.js' + v, js)), { practiceChapters } = await import(new URL('practice.js' + v, js));
let bad = 0; const fail = t => { bad++; console.log('  ' + t); };
// A canvas that writes down what is drawn on it
const record = () => { let h = 7, n = 0; const add = s => { n++; for (const c of s) h = Math.imul(h, 31) + c.charCodeAt(0) | 0; }; const g = new Proxy({}, { get: (t, k) => k === 'createLinearGradient' ? () => ({ addColorStop() {} }) : t[k] ?? ((...a) => { if (a.some(x => typeof x === 'number' && !Number.isFinite(x))) fail(`${String(k)} got a number that is not finite`); add(String(k) + a.map(x => typeof x === 'number' ? x.toFixed(2) : x).join()); }), set: (t, k, x) => { t[k] = x; if (typeof x !== 'object') add(k + x); return true; } }); return { g, done: () => `${h}/${n}`, n: () => n }; };
const draw = (p, w = 620, h = 250) => { const r = record(); paint(r.g, w, h, p); return r; };

const all = [...chapters, ...serverChapters, ...practiceChapters], seen = new Map(), used = new Set(), ids = new Set();
for (const c of all) {
  if (!INK_OF[c.id]) fail(`chapter ${c.id} has no ink`);
  c.items.forEach((it, i) => {
    ids.add(it.id); if (!PLATE_OF[it.id] && !PLATE_OF[it.id.replace(/^r-/, '')]) fail(`${it.id} has no plate of its own`);
    const p = plateOf(c.id, it.id), r = draw(p); used.add(p.plate); if (!PLATES[p.plate]) fail(`${it.id}: unknown plate ${p.plate}`);
    if (r.n() < 150) fail(`${it.id}: almost nothing is drawn`); if (seen.has(r.done())) fail(`${it.id} looks exactly like ${seen.get(r.done())}`); seen.set(r.done(), it.id);
    if (i && plateOf(c.id, c.items[i - 1].id).plate === p.plate) fail(`${it.id} has the same subject (${p.plate}) as the item before it`);
  });
}
for (const k of Object.keys(PLATE_OF)) if (!ids.has(k)) fail(`the map names ${k}, which is not a lesson`);
for (const k of Object.keys(PLATES)) { if (!used.has(k)) fail(`plate ${k} is never used`); for (const [w, h] of [[220, 220], [1600, 1000]]) { const p = { id: 'x', plate: k, night: true }; if (draw(p, w, h).done() !== draw(p, w, h).done()) fail(`${k} changes from one visit to the next`); } }
for (const [k, t] of Object.entries(INKS)) if (t.flat().some(c => !/^#[0-9A-F]{6}$/i.test(c))) fail(`ink ${k} has a color that is not #RRGGBB`);

// contrast of the interface, from the numbers in the style sheet
const css = fs.readFileSync(new URL('../css/styles.css', js), 'utf8'), blocks = [...css.matchAll(/:root\{([^}]*--fg:[^}]*)\}/g)].map(x => Object.fromEntries([...x[1].matchAll(/--([\w-]+):(#[0-9a-fA-F]{3,6})/g)].map(y => [y[1], y[2]])));
const lum = c => { if (c.length === 4) c = '#' + [...c.slice(1)].map(x => x + x).join(''); return [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255).map(x => x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4).reduce((s, x, i) => s + x * [.2126, .7152, .0722][i], 0); };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
let low = 99; [blocks[0], { ...blocks[0], ...blocks[1] }].forEach((t, i) => { for (const [f, b, min] of [['fg', 'panel', 7], ['fg', 'bg', 7], ['muted', 'panel', 4.5], ['muted', 'bg', 4.5], ['accent', 'panel', 4.5], ['on-btn', 'btn', 4.5], ['on-btn', 'btn-h', 4.5], ['hot', 'panel', 4.5], ['ok', 'panel', 4.5], ['danger', 'panel', 4.5], ['accent2', 'panel', 4.5], ['termfg', 'term', 7], ['prompt', 'term', 7]]) { const q = ratio(t[f], t[b]); low = Math.min(low, q); if (!(q >= min)) fail(`${i ? 'dark' : 'light'}: ${f} on ${b} is ${q.toFixed(2)}, and ${min} is needed`); } });
console.log(`art: ${seen.size} different plates for ${ids.size} lessons, ${used.size} subjects, lowest text contrast ${low.toFixed(1)}, ${bad} problems`);
process.exit(bad ? 1 : 0);

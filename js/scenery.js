/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Puts the plates of art.js on the page: large and quiet behind everything, sharp at the head of a lesson, and small in
// the course outline. They are decoration, so screen readers skip them.
import { paint } from './art.js?v=20270101024831';
import { plateOf } from './art-map.js?v=20270101024831';

const dark = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme:dark)') : { matches: false, addEventListener() {} };
const COURSES = {
  tutorial: { id: 'course-tutorial', plate: 'tree', ink: 'petrol' }, server: { id: 'course-server', plate: 'stacks', ink: 'slate' }, practice: { id: 'course-practice', plate: 'fault', ink: 'oxide' },
};
const HOME = { id: 'home', plate: 'tree', ink: 'petrol', opt: { x: .56, y: .36 } };

export function createScenery({ backdrop, plate }) {
  const all = new Set(), thumbs = new Map();
  // A canvas that remembers what it shows, so it is painted again only when the lesson or the theme changes.
  const sheet = (w, h, cls, weight = 1) => { const c = Object.assign(document.createElement('canvas'), { width: w, height: h, className: cls }), s = { c, weight, what: null, shown: '' }; all.add(s); return s; };
  const show = (s, what) => { s.what = what; const key = what.id + what.plate + dark.matches; if (s.shown === key) return; s.shown = key; const g = s.c.getContext?.('2d'); if (g) paint(g, s.c.width, s.c.height, { ...what, weight: s.weight, night: dark.matches }); };
  const wide = sheet(1600, 1000, 'wide', .55), close = sheet(1240, 500, 'close');
  backdrop.append(wide.c); plate.append(close.c);
  const again = () => { for (const s of all) if (s.what) { s.shown = ''; show(s, s.what); } };
  dark.addEventListener('change', again);
  // The plates made of text need the typeface of the site; it may arrive after the first picture.
  document.fonts?.load?.('12px "Atkinson Mono"').then(again, () => { });
  const thumb = (key, what, w, h, weight) => { if (!thumbs.has(key)) { const s = sheet(w, h, 'thumb', weight); thumbs.set(key, s); show(s, what); } return thumbs.get(key).c; };
  return {
    home() { backdrop.className = 'home'; show(wide, HOME); },
    course(mode) { backdrop.className = ''; show(wide, COURSES[mode]); },
    lesson(chapter, item) { backdrop.className = ''; const p = plateOf(chapter.id, item.id); show(close, p); show(wide, p); },
    // The same element is handed out every time, so redrawing the outline after a command does not make it blink.
    chapterThumb: c => thumb('ch-' + c.id, plateOf(c.id, (c.items.find(x => !x.reading) ?? c.items[0]).id), 220, 220, 2.6),
    courseThumb: mode => thumb('co-' + mode, COURSES[mode], 960, 380, 1.15),
  };
}

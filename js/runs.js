/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Two short walks through lessons that exist already, with the task alone and without the explanation:
//   review   finished lessons come back after 1, 3, 7, 16, 35 and 90 days
//   skip     three tasks of a chapter, for somebody who knows it already
import { chapters } from './chapters.js?v=20270101024831';
import { serverChapters } from './servercourse.js?v=20270101024831';

export const STEPS = [1, 3, 7, 16, 35, 90], PER_DAY = 5, TEST = 3, DAY = 864e5;
// These lessons need what an earlier one has left on the server, such as an SSH key
const NEEDS = new Set(['c5-copy-id', 'c5-remote', 'c5-scp', 'c5-config', 'c5-apt-manage']);
/** A lesson with one task that can be done alone: no reading, exam, conversation or scenario. */
export const single = it => !it.reading && !it.mc && !it.exam && !it.talk && !it.tasks && !NEEDS.has(it.id) && (!it.setup || !!it.prep);
export const LESSONS = [...chapters, ...serverChapters].flatMap(c => c.items).filter(single);
export const today = (now = Date.now()) => { const d = new Date(now); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY); }; // the calendar day of the learner
/** state: { id: [step, due day] }. A finished lesson without an entry is from before the review existed: it is due. */
export const due = (done, state, day) => LESSONS.filter(i => done.has(i.id) && (state[i.id]?.[1] ?? 0) <= day).sort((a, b) => (state[a.id]?.[1] ?? 0) - (state[b.id]?.[1] ?? 0));
export const next = (entry, day, alone) => { const s = alone ? Math.min((entry?.[0] ?? 0) + 1, STEPS.length - 1) : 0; return [s, day + STEPS[s]]; };
/** Two devices: the later date wins. Anything that is not an entry is ignored. */
export const mergeReview = (a, b) => { const o = { ...a }; for (const [k, v] of Object.entries(b && typeof b === 'object' ? b : {})) if (/^[\w-]{1,40}$/.test(k) && Array.isArray(v) && v.length === 2 && v.every(Number.isInteger) && !(o[k]?.[1] >= v[1])) o[k] = v; return o; };
export const open = (chapter, done) => chapter.items.filter(i => single(i) && !done.has(i.id));
export const testable = (chapter, done) => chapter.items.filter(single).length >= TEST && open(chapter, done).length > 0;
export const draw = (chapter, rnd = Math.random) => { const l = chapter.items.filter(single), o = []; while (o.length < TEST) o.push(...l.splice(Math.floor(rnd() * l.length), 1)); return chapter.items.filter(i => o.includes(i)); };
/** What a passed test marks as done: everything that is work, except the exams. */
export const covered = chapter => chapter.items.filter(i => !i.reading && !i.mc && !i.exam).map(i => i.id);

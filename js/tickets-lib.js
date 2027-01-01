/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// What the tickets are built from: tickets.js and tickets-more.js. T() makes a ticket; its last argument is a conversation with
// one answer: [who, what they say, [value, answer, comment] x 3]. The value is 2 good, 1 acceptable, 0 harmful.
export const root = { o: 'root', g: 'root' }, H = u => '/home/' + u;
export const owner = (v, p) => { const n = v.node(p); return n ? n.o ?? v.user : null; }, text = (v, p) => v.read(p) ?? '', jobs = v => v.sys.cron.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));
export const after = (v, first, later) => { const h = v.history, i = h.findIndex(c => first.test(c)); return i >= 0 && h.slice(i + 1).some(c => later.test(c)); };
export const others = (v, p) => +(v.node(p)?.m[2] ?? 9), T = (id, tier, title, body, expect, direction, solution, debrief, res, setup, traps, talk) => ({ id, tier, practice: true, ticket: true, title, body, tasks: expect.map(([text, check]) => ({ text, check })), direction, solution, debrief, res, setup, traps, ...(talk ? { talk: { who: talk[0], steps: [{ say: talk[1], opts: talk.slice(2).map(([v, t, note]) => ({ v, t, note })) }] } } : {}), check: v => expect.every(e => e[1](v)) });
/** The customer got an answer that helps. */
export const talked = v => !!v.talk && v.talk.picks.length === v.talk.steps.length && v.talk.picks.every((p, i) => v.talk.steps[i].opts[p].v > 0);

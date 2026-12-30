/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Lab sessions: who owns which machine, for how long, and who is looking at it. One lab per student.
import { randomBytes } from 'node:crypto';
import { HttpError } from './tokens.js';
const REPLAY = 64 * 1024; // recent output kept in memory, so a reconnected terminal is not empty

export function createSessions({ cfg, driver, audit = () => {}, now = Date.now }) {
  const labs = new Map(), byUser = new Map(); let closing = false;
  const view = l => ({ id: l.id, image: 'ubuntu', created: l.created, expires: l.expires, idleAt: Math.min(l.expires, l.active + cfg.idleMs) });

  async function end(lab, why) {
    if (lab.ended) return lab.ended;
    lab.ended = (async () => {
      const v = lab.viewer; lab.viewer = null; v?.close(why);
      try { lab.stream?.destroy(); } catch { /* already closed */ }
      try { await lab.box?.destroy(); } catch (e) { audit('cleanup-failed', { lab: lab.id, user: lab.user, error: e.message }); } // the sweep removes it later
      labs.delete(lab.id); if (byUser.get(lab.user) === lab.id) byUser.delete(lab.user);
      audit('end', { lab: lab.id, user: lab.user, why, seconds: Math.round((now() - lab.created) / 1000) });
    })();
    return lab.ended;
  }

  async function create(user) {
    if (closing) throw new HttpError(503, 'closing');
    if (byUser.has(user)) throw new HttpError(409, 'exists');
    if (labs.size >= cfg.maxLabs) throw new HttpError(503, 'full');
    const id = randomBytes(12).toString('hex'), t = now(), lab = { id, user, created: t, active: t, expires: t + cfg.maxMs, viewer: null, tail: Buffer.alloc(0), ended: null };
    labs.set(id, lab); byUser.set(user, id); // reserved before the slow part, so two quick clicks cannot start two machines
    try { lab.box = await driver.start({ id, user }); }
    catch (e) { labs.delete(id); byUser.delete(user); audit('start-failed', { lab: id, user, error: e.message }); throw new HttpError(502, 'start'); }
    if (lab.ended || closing) { await lab.box.destroy().catch(() => {}); throw new HttpError(503, 'closing'); }
    const s = lab.stream = lab.box.stream;
    s.on('data', d => { lab.tail = Buffer.concat([lab.tail, d]).subarray(-REPLAY); if (lab.viewer) { if (lab.viewer.send(d) === false) s.pause(); } });
    for (const ev of ['end', 'close', 'error']) s.on(ev, () => end(lab, 'exit'));
    audit('start', { lab: id, user });
    return view(lab);
  }

  const own = (id, user) => { const l = labs.get(id); if (!l || l.user !== user || l.ended) throw new HttpError(404, 'noLab'); return l; }; // the same answer for "not yours" and "does not exist"

  return {
    create, view: (id, user) => view(own(id, user)),
    mine: user => { const id = byUser.get(user), l = id && labs.get(id); return l && l.box && !l.ended ? view(l) : null; },
    end: (id, user, why = 'user') => end(own(id, user), why),
    endAny: async (id, by) => { const l = labs.get(id); if (!l) throw new HttpError(404, 'noLab'); audit('admin-end', { lab: id, user: l.user, by }); await end(l, 'admin'); },
    async reset(id, user) { await end(own(id, user), 'reset'); return create(user); },
    hasTail: id => (labs.get(id)?.tail.length ?? 0) > 0,
    list: () => [...labs.values()].map(l => ({ ...view(l), user: l.user, connected: !!l.viewer })),
    get size() { return labs.size; },
    // viewer = { send(buffer) -> false when it is congested, close(reason) }. A second window takes over from the first.
    attach(id, user, viewer) {
      const l = own(id, user); if (!l.stream) throw new HttpError(404, 'noLab'); const old = l.viewer; l.viewer = viewer; old?.close('moved');
      if (l.tail.length) viewer.send(l.tail); l.stream.resume(); audit('connect', { lab: id, user });
      return {
        input(d) { if (l.viewer === viewer && !l.ended) { l.active = now(); l.stream.write(d); } },
        resize(c, r) { if (l.viewer === viewer && !l.ended) l.box.resize(c, r); },
        drained() { if (l.viewer === viewer && !l.ended) l.stream.resume(); },
        detach() { if (l.viewer === viewer) { l.viewer = null; l.stream.pause(); audit('disconnect', { lab: id, user }); } }, // nobody is reading: a flood of output blocks inside the container
      };
    },
    async sweep() { const t = now(); await Promise.all([...labs.values()].filter(l => l.box && !l.ended).map(l => (t >= l.expires ? end(l, 'expired') : t >= l.active + cfg.idleMs ? end(l, 'idle') : null))); },
    async close() { closing = true; await Promise.all([...labs.values()].map(l => end(l, 'closing'))); },
  };
}

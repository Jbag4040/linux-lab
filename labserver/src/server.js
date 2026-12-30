/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The HTTP and WebSocket face of the lab host.
import Fastify from 'fastify';
import websocket from '@fastify/websocket';
import { checkToken, createTickets, createLimiter, HttpError } from './tokens.js';
import { createSessions } from './sessions.js';

const MAX_MESSAGE = 16 * 1024, HIGH = 1024 * 1024, INPUT_PER_S = 128 * 1024, AUTH_MS = 5000;

export async function buildServer({ cfg, driver, audit = () => {}, now = Date.now }) {
  const app = Fastify({ logger: false, bodyLimit: 4096, trustProxy: false, forceCloseConnections: true });
  const labs = createSessions({ cfg, driver, audit, now }), tickets = createTickets(cfg.ticketMs);
  const mayStart = createLimiter(6, 600000), mayConnect = createLimiter(40, 600000);
  await app.register(websocket, { options: { maxPayload: MAX_MESSAGE } });

  app.addHook('onRequest', async (req, reply) => {
    const o = req.headers.origin; reply.header('vary', 'Origin').header('cache-control', 'no-store').header('x-content-type-options', 'nosniff');
    if (o !== undefined) { if (!cfg.origins.includes(o)) return reply.code(403).send({ error: 'origin' }); reply.header('access-control-allow-origin', o); }
    if (req.method === 'OPTIONS') return reply.header('access-control-allow-headers', 'authorization, content-type').header('access-control-allow-methods', 'GET, POST, DELETE').header('access-control-max-age', '600').code(204).send();
  });
  app.setErrorHandler((e, req, reply) => { if (e instanceof HttpError) return reply.code(e.status).send({ error: e.code }); if (e.statusCode >= 400 && e.statusCode < 500) return reply.code(e.statusCode).send({ error: 'bad' }); console.error(e); return reply.code(500).send({ error: 'server' }); });
  app.setNotFoundHandler((req, reply) => reply.code(404).send({ error: 'notFound' }));

  const who = req => { const x = /^Bearer (\S+)$/.exec(req.headers.authorization ?? ''); if (!x) throw new HttpError(401, 'token'); return checkToken(x[1], cfg.publicKey, now()); };
  const boss = req => { const w = who(req); if (!w.admin) throw new HttpError(404, 'notFound'); return w; };
  const limit = (f, u) => { if (!f(u, now())) throw new HttpError(429, 'tooMany'); };

  app.get('/health', async () => ({ ok: true, service: 'linux-lab-host', images: ['ubuntu'], vm: false, free: Math.max(0, cfg.maxLabs - labs.size) }));
  app.get('/labs/mine', async req => ({ lab: labs.mine(who(req).user) }));
  app.post('/labs', async (req, reply) => { const w = who(req); limit(mayStart, w.user); return reply.code(201).send({ lab: await labs.create(w.user) }); });
  app.post('/labs/:id/reset', async req => { const w = who(req); labs.view(req.params.id, w.user); limit(mayStart, w.user); return { lab: await labs.reset(req.params.id, w.user) }; });
  app.delete('/labs/:id', async req => { await labs.end(req.params.id, who(req).user); return { ok: true }; });
  app.post('/labs/:id/ticket', async req => { const w = who(req); labs.view(req.params.id, w.user); limit(mayConnect, w.user); return { ticket: tickets.issue(w.user, req.params.id, now()) }; });
  // Full virtual machines are a later phase. The route says so instead of pretending.
  app.post('/vms', async req => { who(req); throw new HttpError(501, 'vmDisabled'); });
  app.get('/admin/labs', async req => { boss(req); return { labs: labs.list() }; });
  app.delete('/admin/labs/:id', async req => { const w = boss(req); await labs.endAny(req.params.id, w.user); return { ok: true }; });

  // The ticket travels in the first message and not in the address, because addresses end up in proxy logs.
  // Browser to host: JSON { t: 'ticket' | 'in' | 'size' }. Host to browser: binary terminal output, or JSON { t: 'ready' | 'end' }.
  // With `replay: true` the first binary message is old output, and the browser must not answer the questions in it.
  app.get('/terminal', { websocket: true }, (ws, req) => {
    if (!cfg.origins.includes(req.headers.origin ?? '')) return ws.close(4403, 'origin'); // browsers always send it, so a missing one is refused too
    let term = null, bytes = 0, since = now(), alive = true, timer = null;
    const bye = (code, why) => { try { if (ws.readyState === 1) ws.send(JSON.stringify({ t: 'end', why })); } catch { /* closing */ } ws.close(code, why); };
    const late = setTimeout(() => bye(4401, 'ticket'), AUTH_MS), beat = setInterval(() => { if (!alive) return ws.terminate(); alive = false; ws.ping(); }, 30000);
    ws.on('pong', () => { alive = true; });
    const viewer = {
      send(d) { if (ws.readyState !== 1) return true; ws.send(d, { binary: true }); if (ws.bufferedAmount < HIGH) return true; timer ??= setInterval(() => { if (ws.bufferedAmount < HIGH / 4) { clearInterval(timer); timer = null; term?.drained(); } }, 25); return false; },
      close: why => bye(4000, why),
    };
    ws.on('message', (raw, isBinary) => {
      let x; try { x = isBinary ? null : JSON.parse(raw.toString()); } catch { x = null; }
      if (!x || typeof x !== 'object') return bye(4400, 'bad');
      if (!term) { const k = x.t === 'ticket' && tickets.redeem(x.ticket, now()); if (!k) return bye(4401, 'ticket'); clearTimeout(late); try { ws.send(JSON.stringify({ t: 'ready', ...labs.view(k.lab, k.user), replay: labs.hasTail(k.lab) })); term = labs.attach(k.lab, k.user, viewer); } catch { bye(4404, 'noLab'); } return; }
      const t = now(); if (t - since >= 1000) { since = t; bytes = 0; } bytes += raw.length; if (bytes > INPUT_PER_S) return bye(4429, 'tooMany');
      if (x.t === 'in' && typeof x.d === 'string') term.input(x.d);
      else if (x.t === 'size' && [x.c, x.r].every(Number.isInteger) && x.c >= 2 && x.c <= 500 && x.r >= 2 && x.r <= 200) term.resize(x.c, x.r);
      else if (x.t !== 'size') bye(4400, 'bad');
    });
    ws.on('close', () => { clearTimeout(late); clearInterval(beat); clearInterval(timer); term?.detach(); });
    ws.on('error', () => {});
  });

  app.decorate('labs', labs);
  app.addHook('preClose', async () => { await labs.close(); });
  return app;
}

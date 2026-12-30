import { generateKeyPairSync, sign } from 'node:crypto';
import { Duplex } from 'node:stream';
import { createRequire } from 'node:module';
import { loadConfig } from '../src/config.js';
export const WebSocket = createRequire(import.meta.resolve('@fastify/websocket'))('ws');
export const ORIGIN = 'https://site.test', pair = generateKeyPairSync('ed25519');
export const config = (env = {}) => ({ ...loadConfig({ LAB_ORIGINS: ORIGIN, LAB_PUBLIC_KEY: pair.publicKey.export({ type: 'spki', format: 'pem' }), LAB_PORT: '0', ...env }) });
const p = o => Buffer.from(JSON.stringify(o)).toString('base64url');
export const token = (sub, extra = {}, key = pair.privateKey, now = Date.now()) => { const iat = Math.floor(now / 1000), t = `${p({ alg: 'EdDSA', typ: 'JWT' })}.${p({ iss: 'linux-lab-api', aud: 'linux-lab-host', sub, role: 'student', iat, exp: iat + 300, ...extra })}`; return `${t}.${sign(null, Buffer.from(t), key).toString('base64url')}`; };
export const until = async (f, ms = 8000) => { const end = Date.now() + ms; for (;;) { const r = await f(); if (r) return r; if (Date.now() > end) throw new Error('timed out waiting for: ' + f); await new Promise(r => setTimeout(r, 20)); } };
// A stand-in for Docker: echoes what is typed.
export function fakeDriver() { const boxes = []; return { boxes, async start(meta) { const s = new Duplex({ read() {}, write(d, _, cb) { this.push(d); cb(); } }); const b = { ...meta, stream: s, sizes: [], destroyed: 0, resize: (c, r) => b.sizes.push([c, r]), destroy: async () => { b.destroyed++; } }; boxes.push(b); await new Promise(r => setTimeout(r, 5)); return b; } }; }
export function client(app, base) {
  const api = async (method, path, tok, { origin = ORIGIN } = {}) => { const r = await fetch(base + path, { method, headers: { ...(origin ? { origin } : {}), ...(tok ? { authorization: 'Bearer ' + tok } : {}) } }); return { s: r.status, d: r.status === 204 ? null : await r.json(), h: r.headers }; };
  const term = (ticket, { origin = ORIGIN } = {}) => { const ws = new WebSocket(base.replace('http', 'ws') + '/terminal', origin ? { origin } : {}); const t = { ws, out: '', msgs: [], code: null, send: o => ws.send(JSON.stringify(o)), type: d => ws.send(JSON.stringify({ t: 'in', d })) }; ws.on('open', () => ticket !== undefined && t.send({ t: 'ticket', ticket })); ws.on('message', (d, bin) => { if (bin) t.out += d.toString(); else t.msgs.push(JSON.parse(d)); }); ws.on('close', c => { t.code = c; }); ws.on('error', () => { t.code ??= -1; }); return t; };
  const open = async tok => { const lab = (await api('POST', '/labs', tok)).d.lab, k = (await api('POST', `/labs/${lab.id}/ticket`, tok)).d.ticket, t = term(k); await until(() => t.msgs[0]); return { lab, t }; };
  return { api, term, open };
}

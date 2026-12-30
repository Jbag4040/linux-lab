/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// All settings come from the environment (see .env.example). Anything that would make the host unsafe stops it from
// starting, instead of being replaced by a default nobody notices.
import fs from 'node:fs';
import { createPublicKey } from 'node:crypto';

const int = (env, k, d, min, max) => { const v = env[k] === undefined || env[k] === '' ? d : Number(env[k]); if (!Number.isInteger(v) || v < min || v > max) throw new Error(`${k} must be a whole number from ${min} to ${max}`); return v; };

const cpus = v => { const n = Number(v || 1); if (!(n >= 0.1 && n <= 16)) throw new Error('LAB_CPUS must be a number from 0.1 to 16'); return n; };

export function loadConfig(env = process.env) {
  const origins = (env.LAB_ORIGINS ?? '').split(',').map(s => s.trim()).filter(Boolean);
  if (!origins.length) throw new Error('LAB_ORIGINS is required: the exact addresses of the website, separated by commas');
  for (const o of origins) { let u; try { u = new URL(o); } catch { throw new Error(`LAB_ORIGINS: "${o}" is not an address`); } if (u.origin !== o || !/^https?:$/.test(u.protocol)) throw new Error(`LAB_ORIGINS: write "${o}" as an exact origin such as https://example.com`); }
  const pem = env.LAB_PUBLIC_KEY_FILE ? fs.readFileSync(env.LAB_PUBLIC_KEY_FILE, 'utf8') : env.LAB_PUBLIC_KEY;
  if (!pem) throw new Error('LAB_PUBLIC_KEY_FILE is required: the public half of the key the account server signs with');
  if (/PRIVATE/.test(pem)) throw new Error('LAB_PUBLIC_KEY_FILE contains a private key. That one belongs only on the account server.');
  const publicKey = createPublicKey(pem); if (publicKey.asymmetricKeyType !== 'ed25519') throw new Error('The lab key must be an Ed25519 key');
  const network = env.LAB_NETWORK || 'none';
  if (network !== 'none') throw new Error('LAB_NETWORK: only "none" is supported. Outbound access needs its own firewall design first.');
  return {
    host: env.LAB_HOST || '127.0.0.1', port: int(env, 'LAB_PORT', 8788, 0, 65535), origins, publicKey, network,
    image: env.LAB_IMAGE || 'linux-lab/ubuntu:24.04', runtime: env.LAB_RUNTIME || '',
    maxLabs: int(env, 'LAB_MAX_LABS', 4, 1, 200),
    memoryMb: int(env, 'LAB_MEMORY_MB', 512, 64, 8192), homeMb: int(env, 'LAB_HOME_MB', 192, 16, 4096), cpus: cpus(env.LAB_CPUS), pids: int(env, 'LAB_PIDS', 128, 16, 4096),
    idleMs: int(env, 'LAB_IDLE_MINUTES', 15, 1, 240) * 60000, maxMs: int(env, 'LAB_MAX_MINUTES', 120, 1, 720) * 60000,
    needUserns: env.LAB_ALLOW_NO_USERNS !== '1', ticketMs: 30000, audit: env.LAB_AUDIT_FILE || '',
  };
}

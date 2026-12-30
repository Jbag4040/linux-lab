/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Makes the key pair that connects the account server and the lab host.  node labserver/make-keys.mjs
// The private half goes to Cloudflare as a secret, the public half stays with the lab host.
import { generateKeyPairSync } from 'node:crypto';
import fs from 'node:fs';
const dir = new URL('./keys/', import.meta.url); if (fs.existsSync(new URL('lab-private.pem', dir))) { console.error('labserver/keys already holds a key. Delete it first if you really want a new one.'); process.exit(1); }
fs.mkdirSync(dir, { recursive: true, mode: 0o700 }); const k = generateKeyPairSync('ed25519');
fs.writeFileSync(new URL('lab-private.pem', dir), k.privateKey.export({ type: 'pkcs8', format: 'pem' }), { mode: 0o600 }); fs.writeFileSync(new URL('lab-public.pem', dir), k.publicKey.export({ type: 'spki', format: 'pem' }));
console.log('Created labserver/keys/lab-private.pem and lab-public.pem. Git ignores this folder.');
console.log(`\nPublic key (setup.sh asks for this line, and it is not secret):\n${k.publicKey.export({ type: 'spki', format: 'der' }).toString('base64')}`);

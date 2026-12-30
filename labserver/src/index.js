/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
import fs from 'node:fs';
import { loadConfig } from './config.js';
import { dockerDriver } from './docker.js';
import { buildServer } from './server.js';

const die = (t, e) => { console.error(`linux-lab-host: ${t}${e ? `: ${e.message}` : ''}`); process.exit(1); };
let cfg; try { cfg = loadConfig(); } catch (e) { die('configuration', e); }
const driver = dockerDriver(cfg);
try { await driver.ready(); } catch (e) { die(e.statusCode === 404 ? `the image ${cfg.image} is missing, run: npm run build-image` : 'Docker is not ready', e); }

// One line per event: who started, connected and ended what. What students type is never recorded.
const audit = (event, data) => { const l = JSON.stringify({ at: new Date().toISOString(), event, ...data }); console.log(l); if (cfg.audit) fs.appendFile(cfg.audit, l + '\n', { mode: 0o600 }, () => {}); };
const left = await driver.removeLeftovers(); if (left) audit('leftovers-removed', { count: left });
const app = await buildServer({ cfg, driver, audit });
await app.listen({ host: cfg.host, port: cfg.port });
audit('listening', { host: cfg.host, port: app.server.address().port, runtime: cfg.runtime || 'runc' });

const sweep = setInterval(() => app.labs.sweep().catch(e => console.error(e)), 10000);
let stopping = false; for (const s of ['SIGINT', 'SIGTERM']) process.on(s, async () => { if (stopping) return; stopping = true; clearInterval(sweep); await app.close(); process.exit(0); });

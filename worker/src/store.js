/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Every database call the API makes goes through this small interface. Two implementations:
// d1Store for the real Cloudflare D1 database, memStore for the tests.
//
// Keeping the SQL in one file means the request handler can be tested without a database, and it
// means that swapping D1 for something else later is one file of work rather than a rewrite.

const REPORTS = `CREATE TABLE IF NOT EXISTS reports (id INTEGER PRIMARY KEY AUTOINCREMENT, at INTEGER NOT NULL, lab TEXT NOT NULL,
  item TEXT NOT NULL, lang TEXT NOT NULL, kind TEXT NOT NULL, version TEXT NOT NULL, text TEXT NOT NULL)`;

export function d1Store(db) {
  const one = async (sql, ...args) => await db.prepare(sql).bind(...args).first();
  const run = async (sql, ...args) => { await db.prepare(sql).bind(...args).run(); };
  const all = async (sql, ...args) => (await db.prepare(sql).bind(...args).all()).results || [];
  return {
    getUser: name => one('SELECT name, pass_salt, pass_hash, rec_salt, rec_hash FROM users WHERE name = ?', name),
    // The admin console's one read. Ordered newest-seen first, because that is the column
    // anybody looking at this list actually cares about.
    listUsers: limit => all(
      'SELECT u.name, u.created, u.seen, u.country, p.tutorial, p.practice, p.chapter, p.pchapter, p.updated'
      + ' FROM users u LEFT JOIN progress p ON p.name = u.name ORDER BY u.seen DESC LIMIT ?', limit),
    addUser: u => run(
      'INSERT INTO users (name, pass_salt, pass_hash, rec_salt, rec_hash, created, seen, country) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      u.name, u.pass_salt, u.pass_hash, u.rec_salt, u.rec_hash, u.created, u.created, u.country || null),
    setPassword: (name, salt, hash) => run('UPDATE users SET pass_salt = ?, pass_hash = ? WHERE name = ?', salt, hash, name),
    // COALESCE keeps the last known country when a request arrives without one, so signing in
    // from a local dev server does not blank out what the edge reported yesterday.
    touchUser: (name, at, country) => run('UPDATE users SET seen = ?, country = COALESCE(?, country) WHERE name = ?', at, country || null, name),
    deleteUser: name => run('DELETE FROM users WHERE name = ?', name),

    getProgress: name => one('SELECT tutorial, practice, chapter, pchapter, labs, updated FROM progress WHERE name = ?', name),
    putProgress: p => run(
      `INSERT INTO progress (name, tutorial, practice, chapter, pchapter, labs, updated) VALUES (?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(name) DO UPDATE SET tutorial = excluded.tutorial, practice = excluded.practice,
         chapter = excluded.chapter, pchapter = excluded.pchapter, labs = excluded.labs,
         updated = excluded.updated`,
      p.name, p.tutorial, p.practice, p.chapter, p.pchapter, p.labs || '{}', p.updated),

    getSession: hash => one('SELECT token_hash, name, expires FROM sessions WHERE token_hash = ?', hash),
    addSession: s => run('INSERT INTO sessions (token_hash, name, created, expires) VALUES (?, ?, ?, ?)', s.token_hash, s.name, s.created, s.expires),
    deleteSession: hash => run('DELETE FROM sessions WHERE token_hash = ?', hash),
    deleteUserSessions: name => run('DELETE FROM sessions WHERE name = ?', name),
    // Housekeeping: expired sessions and stale rate-limit counters are swept on a schedule, so the
    // tables cannot grow without limit on an account that is never used again.
    sweep: at => run('DELETE FROM sessions WHERE expires < ?', at).then(() => run('DELETE FROM attempts WHERE reset < ?', at)),

    getAttempts: k => one('SELECT k, n, reset FROM attempts WHERE k = ?', k),
    putAttempts: a => run(
      `INSERT INTO attempts (k, n, reset) VALUES (?, ?, ?)
       ON CONFLICT(k) DO UPDATE SET n = excluded.n, reset = excluded.reset`, a.k, a.n, a.reset),
    clearAttempts: k => run('DELETE FROM attempts WHERE k = ?', k),

    getLabAccess: name => one('SELECT name, status, role, updated FROM lab_access WHERE name = ?', name),
    putLabAccess: a => run(
      `INSERT INTO lab_access (name, status, role, updated) VALUES (?, ?, ?, ?)
       ON CONFLICT(name) DO UPDATE SET status = excluded.status, role = excluded.role, updated = excluded.updated`, a.name, a.status, a.role, a.updated),
    listLabAccess: limit => all('SELECT name, status, role, updated FROM lab_access ORDER BY updated DESC LIMIT ?', limit),

    addHealthLog: h => run('INSERT INTO health_log (at, ok, detail) VALUES (?, ?, ?)', h.at, h.ok ? 1 : 0, h.detail || null),
    recentHealthLog: limit => all('SELECT at, ok, detail FROM health_log ORDER BY at DESC LIMIT ?', limit),
    pruneHealthLog: before => run('DELETE FROM health_log WHERE at < ?', before),

    // The deployment does not run migrations, so the first report creates its table. Nothing else depends on it.
    addReport: async r => {
      const add = () => run('INSERT INTO reports (at, lab, item, lang, kind, version, text) VALUES (?, ?, ?, ?, ?, ?, ?)', r.at, r.lab, r.item, r.lang, r.kind, r.version, r.text);
      try { await add(); } catch (err) { if (!/no such table/i.test(String(err?.message ?? err))) throw err; await run(REPORTS); await add(); }
    },
    listReports: async limit => { try { return await all('SELECT id, at, lab, item, lang, kind, version, text FROM reports ORDER BY id DESC LIMIT ?', limit); } catch (err) { if (/no such table/i.test(String(err?.message ?? err))) return []; throw err; } },
    deleteReport: id => run('DELETE FROM reports WHERE id = ?', id),
    pruneReports: keep => run('DELETE FROM reports WHERE id <= (SELECT MAX(id) FROM reports) - ?', keep),
  };
}

// In-memory equivalent, used by tests/auth.test.mjs. Same method names, same shapes, no SQL.
export function memStore() {
  const users = new Map(), progress = new Map(), sessions = new Map(), attempts = new Map(), access = new Map();
  const health = [], reports = []; let reportId = 0;
  const copy = v => (v === undefined ? null : { ...v });
  return {
    _users: users, _progress: progress, _sessions: sessions, _attempts: attempts, _health: health,
    getUser: async name => copy(users.get(name)),
    listUsers: async limit => [...users.values()]
      .sort((a, b) => (b.seen || 0) - (a.seen || 0)).slice(0, limit)
      .map(u => ({ ...copy(u), ...(progress.get(u.name) || {}) })),
    addUser: async u => { if (users.has(u.name)) throw new Error('UNIQUE constraint failed: users.name'); users.set(u.name, { ...u, seen: u.created, country: u.country || null }); },
    setPassword: async (name, salt, hash) => { const u = users.get(name); if (u) { u.pass_salt = salt; u.pass_hash = hash; } },
    touchUser: async (name, at, country) => { const u = users.get(name); if (u) { u.seen = at; if (country) u.country = country; } },
    deleteUser: async name => { users.delete(name); progress.delete(name); access.delete(name); for (const [h, s] of sessions) if (s.name === name) sessions.delete(h); },

    getProgress: async name => copy(progress.get(name)),
    putProgress: async p => { progress.set(p.name, { ...p }); },

    getSession: async hash => copy(sessions.get(hash)),
    addSession: async s => { sessions.set(s.token_hash, { ...s }); },
    deleteSession: async hash => { sessions.delete(hash); },
    deleteUserSessions: async name => { for (const [h, s] of sessions) if (s.name === name) sessions.delete(h); },
    sweep: async at => {
      for (const [h, s] of sessions) if (s.expires < at) sessions.delete(h);
      for (const [k, a] of attempts) if (a.reset < at) attempts.delete(k);
    },

    getAttempts: async k => copy(attempts.get(k)),
    putAttempts: async a => { attempts.set(a.k, { ...a }); },
    clearAttempts: async k => { attempts.delete(k); },

    getLabAccess: async name => copy(access.get(name)),
    putLabAccess: async a => { access.set(a.name, { ...a }); },
    listLabAccess: async limit => [...access.values()].sort((a, b) => b.updated - a.updated).slice(0, limit).map(copy),

    addHealthLog: async h => { health.push({ ...h }); },
    recentHealthLog: async limit => health.slice(-limit).reverse(),
    pruneHealthLog: async before => { for (let i = health.length - 1; i >= 0; i--) if (health[i].at < before) health.splice(i, 1); },

    addReport: async r => { reports.push({ id: ++reportId, ...r }); },
    listReports: async limit => reports.slice(-limit).reverse().map(copy),
    deleteReport: async id => { const i = reports.findIndex(r => r.id === id); if (i >= 0) reports.splice(i, 1); },
    pruneReports: async keep => { for (let i = reports.length - 1; i >= 0; i--) if (reports[i].id <= reportId - keep) reports.splice(i, 1); },
  };
}

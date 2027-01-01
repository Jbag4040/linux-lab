-- Linux Lab account database (Cloudflare D1 / SQLite).
-- Apply with:  wrangler d1 execute linux-lab --remote --file=./schema.sql
--
-- Note what is not here: no email, no real name, no IP addresses, no event log. The only way to
-- contact a person through this database is not to, which is the intention.

CREATE TABLE IF NOT EXISTS users (
  name      TEXT PRIMARY KEY,        -- lowercase username, 1-20 chars
  pass_salt TEXT NOT NULL,           -- random per user
  pass_hash TEXT NOT NULL,           -- SHA-256(salt + ':' + key the browser derived from the password)
  rec_salt  TEXT NOT NULL,
  rec_hash  TEXT NOT NULL,           -- the same treatment for the six-word recovery phrase
  created   INTEGER NOT NULL,        -- epoch ms
  seen      INTEGER NOT NULL,
  -- Two-letter country code, as Cloudflare reports it at the edge, refreshed on each sign-in.
  -- A country and nothing finer: no city, no region, no IP address, stored or logged. It is here
  -- so the admin console can answer "roughly where is this course being used", which is the only
  -- question about location worth asking of a free teaching site. NULL where Cloudflare does not
  -- say, which includes every local development request.
  country   TEXT
);

CREATE TABLE IF NOT EXISTS progress (
  name     TEXT PRIMARY KEY REFERENCES users(name) ON DELETE CASCADE,
  tutorial TEXT NOT NULL DEFAULT '[]',   -- JSON array of finished lesson ids
  practice TEXT NOT NULL DEFAULT '[]',   -- JSON array of solved scenario ids
  chapter  TEXT,                         -- where to reopen the sidebar
  pchapter TEXT,
  -- Progress belonging to the other labs on this origin, as JSON: { "<lab>": { updated, data } }.
  -- The server never looks inside `data`. Latin Lab's progress is a different shape from Linux
  -- Lab's and will change again, and a column per lab — or worse, this file knowing what a
  -- Latin passage score looks like — would make every change to a lab a change to the database.
  -- What the server does enforce is that a blob never goes backwards in time: a PUT carrying an
  -- older `updated` than the stored one is ignored for that lab, so a device that has been
  -- offline for a week cannot overwrite what a device used yesterday wrote. Merging two live
  -- versions is the client's job, since only the client knows what the fields mean.
  labs     TEXT NOT NULL DEFAULT '{}',
  updated  INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,       -- SHA-256 of the token; the token itself is never stored
  name       TEXT NOT NULL REFERENCES users(name) ON DELETE CASCADE,
  created    INTEGER NOT NULL,
  expires    INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_name ON sessions(name);
CREATE INDEX IF NOT EXISTS sessions_expires ON sessions(expires);

-- Failed sign-in and recovery counters, one row per key per window.
CREATE TABLE IF NOT EXISTS attempts (
  k     TEXT PRIMARY KEY,            -- 'login:<user>' or 'recover:<user>'
  n     INTEGER NOT NULL,
  reset INTEGER NOT NULL             -- epoch ms when the count goes back to zero
);
CREATE INDEX IF NOT EXISTS attempts_reset ON attempts(reset);

-- One row per scheduled health check (see the `scheduled` handler in worker.js). Pruned to the
-- last ~30 days so this never grows without bound. Nothing personal is ever recorded here.
CREATE TABLE IF NOT EXISTS health_log (
  id     INTEGER PRIMARY KEY AUTOINCREMENT,
  at     INTEGER NOT NULL,           -- epoch ms of the check
  ok     INTEGER NOT NULL,           -- 1 if the database answered, 0 if it did not
  detail TEXT                        -- short error text, only set when ok = 0
);
CREATE INDEX IF NOT EXISTS health_log_at ON health_log(at);

-- Who may start real Linux machines (see worker/src/labs.js). An account without a row here has simply never asked.
CREATE TABLE IF NOT EXISTS lab_access (
  name    TEXT PRIMARY KEY REFERENCES users(name) ON DELETE CASCADE,
  status  TEXT NOT NULL CHECK (status IN ('requested', 'approved', 'suspended')),
  role    TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
  updated INTEGER NOT NULL
);

-- What learners report with "Something is wrong here" (src/reports.js). Never linked to an account.
CREATE TABLE IF NOT EXISTS reports (
  id      INTEGER PRIMARY KEY AUTOINCREMENT,
  at      INTEGER NOT NULL,
  lab     TEXT NOT NULL,
  item    TEXT NOT NULL,
  lang    TEXT NOT NULL,
  kind    TEXT NOT NULL,
  version TEXT NOT NULL,
  text    TEXT NOT NULL
);

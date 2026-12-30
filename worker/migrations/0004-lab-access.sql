-- Who may start real Linux machines. Nobody is in this table until they ask, or until they are approved.
--
-- Safe against the live database: it only adds a table. Until it has been run, only the /api/lab routes fail;
-- signing in and saving progress do not touch it.
--
--   wrangler d1 execute linux-lab --remote --file=migrations/0004-lab-access.sql
CREATE TABLE IF NOT EXISTS lab_access (
  name    TEXT PRIMARY KEY REFERENCES users(name) ON DELETE CASCADE,
  status  TEXT NOT NULL CHECK (status IN ('requested', 'approved', 'suspended')),
  role    TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
  updated INTEGER NOT NULL
);

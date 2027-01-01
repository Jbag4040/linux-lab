-- What learners report with "Something is wrong here". No name, no address: see src/reports.js.
--
-- You do not have to run this by hand. The Worker creates the table by itself with the first report (see store.js).
-- Safe against the live database: it only adds a table.
--
--   wrangler d1 execute linux-lab --remote --file=migrations/0005-reports.sql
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

-- Adds the coarse location column the admin console reads.
--
-- Safe against the live database: SQLite adds the column with NULL for every existing row, and
-- every read path treats NULL as "not known", which is what it honestly is for anybody who signed
-- up before this shipped. Running it a second time fails with "duplicate column name", which is
-- harmless — it means the column is already there.
--
--   wrangler d1 execute linux-lab --remote --file=migrations/0002-country.sql
ALTER TABLE users ADD COLUMN country TEXT;

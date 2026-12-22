-- Adds the column that carries the other labs' progress, so a Latin Lab score follows an
-- account between devices the way a Linux Lab lesson already does.
--
-- Safe against the live database: existing rows get the default '{}', which every read path
-- already treats as "nothing from the other labs yet". Running it twice fails with "duplicate
-- column name", which is harmless — it means the column is already there.
--
--   wrangler d1 execute linux-lab --remote --file=migrations/0003-labs.sql
ALTER TABLE progress ADD COLUMN labs TEXT NOT NULL DEFAULT '{}';

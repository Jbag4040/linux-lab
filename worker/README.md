# Linux Lab account API

A small Cloudflare Worker and D1 database that lets a learner register, sign in, and carry their
progress from a desktop to a phone. Deploying it is optional: with no API configured, Linux Lab
creates accounts in the browser instead and everything else works the same.

## What it stores

| Column | Why |
| --- | --- |
| username | so you can sign in |
| salted hash of a key derived from your password | so you can prove it is you |
| salted hash of your recovery phrase | so a forgotten password is not the end |
| list of finished lesson ids | so the next device knows where you are |
| created / last-seen timestamps | housekeeping |
| two-letter country code | so the admin console can answer "where is this being used" |
| other labs' progress, as one opaque blob per lab | so progress follows an account between devices |

The country is whatever Cloudflare reports at the edge, refreshed on each sign-in. A country and
nothing finer: no city, no region, and no IP address is stored or written to a log here or
anywhere else in this service. It is NULL for anybody who signed up before this column existed and
for every request from a local development server.

There is no email address, no real name, no IP log, no analytics, no cookies and no third-party
request anywhere in this code. There is nothing in the database that could be sold to a marketer,
which is the point: the only thing it knows about you is which Linux lessons you have finished.

`DELETE /api/account` erases the account, its progress and its sessions. No confirmation email, no
waiting period, no dark pattern.

## How passwords are handled

The slow part of password hashing happens in the browser, not here. `js/auth.js` runs PBKDF2-SHA256
with 600,000 iterations over your password and sends only the resulting 256-bit key. This Worker
salts that key per user and stores a SHA-256 of it.

That split is deliberate. A request on the Workers free tier gets about 10ms of CPU, which is not
enough for a slow KDF, and a server that cannot afford to hash properly tends to hash badly. Doing
the stretching in the browser keeps the protection that matters: if this database were stolen, an
attacker would still have to run 600k PBKDF2 iterations per guess to recover anyone's password. A
fast hash is only dangerous over low-entropy input, and what arrives here is already a stretched
256-bit key.

Sessions are random 256-bit tokens, stored only as hashes, valid for 90 days and revoked on sign-out
or password reset. Sign-in is limited to 10 failures per account per 15 minutes and recovery to 5,
which is what keeps a six-word phrase (2^48 combinations) comfortably out of reach.

## Deploy it

You need a free Cloudflare account and Node.

```sh
cd worker
npx wrangler login
npx wrangler d1 create linux-lab          # copy the database_id it prints
```

Put that id into `wrangler.toml`, and set `ALLOWED_ORIGINS` to your own site (and nothing else —
a wildcard there would let any page on the internet make requests with a visitor's session):

```toml
[vars]
ALLOWED_ORIGINS = "https://jbag4040.github.io"

[[d1_databases]]
database_id = "the-id-wrangler-printed"
```

Create the tables and deploy:

```sh
npx wrangler d1 execute linux-lab --remote --file=./schema.sql
npx wrangler deploy
```

If the database was created before a column was added, `schema.sql` will not add it —
`CREATE TABLE IF NOT EXISTS` does nothing to a table that already exists. Apply the files in
`migrations/` instead, oldest first; each is safe to run twice except where it says otherwise:

```sh
npx wrangler d1 execute linux-lab --remote --file=migrations/0002-country.sql
npx wrangler d1 execute linux-lab --remote --file=migrations/0003-labs.sql
```

Wrangler prints the Worker's address. Put it in `js/config.js`:

```js
export const API_BASE = 'https://linux-lab-api.your-subdomain.workers.dev';
```

Commit that, and accounts start working across devices. Check it is alive with:

```sh
curl https://linux-lab-api.your-subdomain.workers.dev/api/health
```

## Keep it deployed automatically

A GitHub Actions workflow at `.github/workflows/deploy-worker.yml` redeploys the Worker on every push
that touches this folder, using `cloudflare/wrangler-action`. One-time setup:

1. In the Cloudflare dashboard, create an API token from the **Edit Cloudflare Workers** template,
   scoped to this account only (drop the Zone policy entirely if you're on a `workers.dev` subdomain
   with no custom domain — it has nothing to scope to and will block token creation otherwise).
2. Add it as a GitHub repository secret named `CLOUDFLARE_API_TOKEN` (Settings → Secrets and
   variables → Actions).

After that, `git push` is the whole deploy process. No more running `wrangler deploy` by hand.

## Uptime monitoring

A cron trigger in `wrangler.toml` runs every 15 minutes, confirms the database answers, and logs
the result to a `health_log` table. [status.html](../status.html) reads that history through
`GET /api/status` and shows the current state and a short uptime strip — no third-party monitoring
service required.

To get a notification when a check fails, set a Discord (or other Slack-compatible) incoming
webhook URL as a Worker secret:

```sh
npx wrangler secret put ALERT_WEBHOOK_URL
```

Without it, failures are still recorded and visible on the status page; they just aren't announced
anywhere.

## Backups

`.github/workflows/backup-d1.yml` exports the database daily and keeps the dump as a 30-day GitHub
Actions artifact. See [docs/DR-RUNBOOK.md](../docs/DR-RUNBOOK.md) for where to find a backup, how to
restore one, and what this does and doesn't protect against.

That workflow needs `D1:Edit` on the same `CLOUDFLARE_API_TOKEN` secret used for deploys — add it to
the existing token's permissions if the export step fails with an authorization error.

### Free tier

100,000 requests a day. A learner costs a handful of requests per session: one to sign in, one to
pull progress, and one batched write every time they finish something. A classroom will not come
close.

## Try it without deploying

```sh
node worker/dev-server.mjs
```

That runs the same handler over plain HTTP with an in-memory database on `127.0.0.1:8787`. Point
the site at it from the browser console and reload:

```js
localStorage.setItem('linuxlab-dev-api', 'http://127.0.0.1:8787')
```

Accounts vanish when you stop the process.

## The endpoints

| Method | Path | Body | Returns |
| --- | --- | --- | --- |
| GET | `/api/health` | | `{ok, service}` |
| GET | `/api/status` | | `{service, uptimePct, checks}` — health-check history for status.html |
| POST | `/api/register` | `{user, key}` | `{user, token, phrase, progress}` |
| POST | `/api/login` | `{user, key}` | `{user, token, progress}` |
| POST | `/api/recover` | `{user, phrase, key}` | `{user, token, progress}` |
| POST | `/api/logout` | | `{ok}` |
| GET | `/api/progress` | | `{user, progress}` |
| PUT | `/api/progress` | `{tutorial, practice, chapter, pchapter}` | `{user, progress}` merged |
| DELETE | `/api/account` | | `{ok}` |
| GET | `/api/admin/users` | | `{count, users}` — needs the admin key, see below |

`key` is the hex key the browser derived; the password itself never appears. Everything after
`/api/logout` needs `Authorization: Bearer <token>`.

Progress is merged as a **union**, never overwritten. Finishing a lesson is permanent, so if the
laptop knows about lesson 7 and the phone knows about lesson 9, the account ends up with both and
no device can erase the other's work. Only the "where was I" marker follows last-write-wins.

Errors come back as `{error: "code"}` with codes the browser turns into translated sentences:
`userBad`, `userTaken`, `signinBad`, `recoverBad`, `tooMany`, `session`, `bad`, `server`. Sign-in
and recovery deliberately give the same answer for a wrong password and an unknown username, so the
API cannot be used to find out who has an account.

## Other labs' progress

Latin Lab is served from the same origin and shares this account, so its progress rides along
in `progress.labs`: a JSON object, one entry per lab, each `{ updated, data }`.

**The server never looks inside `data`.** Latin Lab's state is a different shape from Linux
Lab's and will change again, and a column per lab — or this worker knowing what a passage score
is — would make every change to a lab a change to the database. What the server does enforce:

- a blob never goes backwards: a PUT carrying an older `updated` than the stored one is ignored
  for that lab, so a device that has been offline for a week cannot overwrite yesterday's work;
- the same timestamp is accepted, so a client that pulled, merged and pushed back wins;
- each lab is independent, and a push carrying no `labs` key at all leaves the column alone —
  which is what every Linux Lab push does;
- a lab name must be lowercase and short, and a blob is capped at 128 KB. A Latin Lab account
  that has finished all 686 sentences in both directions is about 85 KB, so the cap is generous,
  but an opaque column with no limit is an invitation.

Merging two live versions is the client's job, since only the lab that wrote the fields knows
what they mean. `tests/auth.test.mjs` covers all of the above, including that one account cannot
read another's blob.

Adding the column to a database that already exists needs `migrations/0003-labs.sql`;
`schema.sql` will not do it, because `CREATE TABLE IF NOT EXISTS` does nothing to a table that
is already there.

## The admin console

`GET /api/admin/users` is the only route that returns anybody else's rows, so it is the only route
with a real secret in front of it:

```
wrangler secret put ADMIN_KEY        # a long random string of your choosing
```

Send it as `Authorization: Bearer <ADMIN_KEY>`. It returns one row per account — username, country,
when they joined, when they were last seen, how many tutorial and practice lessons they have
finished, and where they are up to. It never returns a hash, a salt or a session token.

With **no** `ADMIN_KEY` set the route answers `404`, not `403`, and so does a wrong key. A 403 would
confirm to anybody scanning that there is an admin surface here worth guessing at. Wrong keys are
rate-limited like password guesses, and the comparison hashes both sides first so a wrong key costs
the same time as a right one.

The key is **not** `AMIN*3030`. That string, typed at any of the three sign-in screens, unlocks the
lessons in that one browser by setting a flag in `sessionStorage`; it lives in a public repository,
so it is worth what a public string is worth and is not accepted here. The browser-side console page
is `admin.html` on the hub, which asks for the real key and keeps it for the tab only.

A session token is not an admin key either — the console and the courses share an origin, so a
stolen course session must buy nothing here. `tests/auth.test.mjs` asserts exactly that.

## Tests

`npm test` at the repo root runs `tests/auth.test.mjs`, which drives this handler directly with an
in-memory store and a fixed clock — no wrangler, no network, no database. It covers registration,
sign-in, rate limiting, session expiry, recovery, progress merging, input validation, CORS,
account deletion, the other labs' progress column, and the admin route: that it is absent without a key, refuses a session token,
throttles guesses, never leaks a hash, and records a country only when the edge reports a valid
one and never blanks a known one.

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

`key` is the hex key the browser derived; the password itself never appears. Everything after
`/api/logout` needs `Authorization: Bearer <token>`.

Progress is merged as a **union**, never overwritten. Finishing a lesson is permanent, so if the
laptop knows about lesson 7 and the phone knows about lesson 9, the account ends up with both and
no device can erase the other's work. Only the "where was I" marker follows last-write-wins.

Errors come back as `{error: "code"}` with codes the browser turns into translated sentences:
`userBad`, `userTaken`, `signinBad`, `recoverBad`, `tooMany`, `session`, `bad`, `server`. Sign-in
and recovery deliberately give the same answer for a wrong password and an unknown username, so the
API cannot be used to find out who has an account.

## Tests

`npm test` at the repo root runs `tests/auth.test.mjs`, which drives this handler directly with an
in-memory store and a fixed clock — no wrangler, no network, no database. It covers registration,
sign-in, rate limiting, session expiry, recovery, progress merging, input validation, CORS and
account deletion.

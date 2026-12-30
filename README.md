# Linux Lab

**Learn Linux by doing it, right in your browser.** Linux Lab is an interactive trainer for aspiring network administrators: a lesson on one side, a simulated terminal on the other. After every command the lab checks the state of the simulated server, so learners get instant feedback and never touch a real system.

**Live demo: https://jbag4040.github.io/linux-lab/**

![Linux Lab landing page](docs/landing.webp)

## Why I built it

I wanted to learn Linux properly, and most tutorials let you read without ever running anything. So I built the trainer I wished I had: a browser-based lab where every lesson is a task you complete in a working terminal, and every mistake teaches you something. It is also a design and engineering exercise. It is a complete product with no framework, no build step and no dependencies: plain HTML, CSS and ES modules.

## What it does

- **Tutorial mode.** 8 chapters (basics, files and text, users and permissions, processes, remote access, advanced networking, shell scripting, troubleshooting). Each has lessons, 3 hands-on scenarios and a quiz. Lessons unlock in order. A midterm and a final exam test what you learned and explain every wrong answer, with a link back to the lesson that teaches it.
- **Server Administration.** A second, separate course for people who want to do this for a living. It follows a skills guide for remote Linux administration in ten chapters (core administration, remote management, networking, security, monitoring, automation, AWS, backup and recovery, containers and virtualization, professional skills) and ends with a home-lab project. 74 hands-on lessons and scenarios cover systemd units, nginx, TLS, jump hosts, tunnels, WireGuard, VLANs, NAT, SELinux, MFA, auditing, Prometheus, Grafana, Git, Ansible, Terraform, the AWS CLI, Restic, PostgreSQL dumps, Docker Compose, Kubernetes and KVM. All of it is simulated in the browser, so nothing can break and nothing costs money. The menus are translated; the lessons are in English for now.
- **Real servers (optional, off by default).** Approved learners can open a real Ubuntu container in the browser, next to the simulated lessons of the Server Administration course. A separate machine runs it; see [labserver/README.md](labserver/README.md). Without one, the site has no trace of the feature.
- **Practice scenarios.** 20 story-driven problems across four difficulty levels, such as a missing file, a sleeping web server, a runaway process and a broken firewall. Each has staged objectives and three progressive hints.
- **Impossible bonus scenario.** A timed incident-response mission that unlocks after the 20 scenarios. It has a countdown clock, misleading alerts in the terminal, and a time penalty for every wrong move. It is a no-win scenario in the spirit of the Kobayashi Maru, so doing everything right is not enough. Run out of time and a doomsday screen plays.
- **Seven languages.** English, Spanish, German, Latin, Thai, Japanese and Chinese. Lessons, hints, quizzes and terminal messages are translated. Command names, flags and paths stay literal, as they would on a real server.
- **Accounts that follow you.** Register with a username and password and the lab remembers where you are, so you can start a chapter on a laptop and finish it on a phone. No email address is asked for, nothing is tracked, and the password is stretched in the browser so it never leaves the device. A forgotten password is recovered with a six-word phrase shown once at sign-up. The account server is an optional Cloudflare Worker you host yourself; with none configured the same screens create accounts in the browser instead.
- **Built for a phone, not just shrunk to fit.** On a narrow screen the lesson and the terminal become two panes you switch between, the chapter outline becomes a drawer, the current task stays pinned above the terminal while you type, and a key strip puts `Tab`, `|`, `~`, `/` and command history one tap away instead of three keyboard layers deep. The terminal tracks the on-screen keyboard rather than hiding behind it.
- **Light and dark themes** that follow the operating system, and keyboard focus rings throughout. Animations respect the reduced-motion setting.

| Lesson with live checking | Practice scenario in dark mode |
| --- | --- |
| ![A tutorial lesson with the simulated terminal](docs/lesson.webp) | ![A practice scenario with staged objectives](docs/scenario-dark.webp) |

## The Impossible scenario

This is the part where I let the product have some personality. The mission is to disarm an automated launch system in 90 minutes, while a hostile program tries to mislead you. It is deliberately rigged: complete every objective and the launch still fires. Players who stop to ask who decides the outcome can find a way out, and are rewarded with a different ending.

![The time limit, misleading alerts and a mistake penalty](docs/impossible-clock.webp)

- A 2-minute briefing countdown runs first, then a 1 hour 30 minute clock. Alerts appear in the terminal every 10 minutes, and some of them are lies.
- Mistakes cost 5 minutes each, and the list is broad: unknown or Windows commands, commands that fail, rebooting, tampering with logs, reckless permission changes, weakening the firewall, killing or deleting things that belong there, running hostile code and more. A repeated mistake of the same kind is charged again if it is a new command line.
- If the clock runs out, the world ends on screen, with sound you can mute. If you find the way out, you get fireworks, fighter jets, a bowing crowd and a certificate for original thinking.

| Time runs out | Mission complete |
| --- | --- |
| ![The doomsday screen](docs/doomsday.webp) | ![The victory celebration](docs/finale.webp) |

## Design

The look is meant to feel like a calm, modern product rather than a school exercise.

- **Palette.** One indigo accent on a calm base, with teal reserved for the prompt, progress and success. I checked the choices against how real products do it: [most SaaS sites are light by default and most dark UIs use a cool charcoal rather than saturated navy or pure black](https://www.saasframe.io/foundations/colors), and [dark themes work best with softened accents and at least 4.5:1 contrast on controls](https://smashingmagazine.com/2025/04/inclusive-dark-mode-designing-accessible-dark-themes/).
- **Terminal as the hero.** It is the one dark, high-contrast surface in the app, with a teal focus bar on the input line.
- **First screen.** A short headline, two clear choices with one-line descriptions, a language picker, and a live preview of a terminal session.
- **Design tokens.** Colors, shadows and fonts are CSS custom properties in `css/styles.css`, so the light and dark themes share one set of rules.

### On a phone

A phone cannot show an outline, a lesson and a terminal at once, so it does not try. The lesson and the
terminal are two panes behind a tab strip, the outline slides over, and the terminal pane keeps the task
in sight and hands you the characters a phone keyboard buries.

| Landing, Japanese | Lesson pane, dark | Terminal pane, mid-mission |
| --- | --- | --- |
| ![The landing page on a phone in Japanese](docs/phone-landing.webp) | ![The lesson pane on a phone in dark mode](docs/phone-course.webp) | ![The terminal pane on a phone, showing the countdown clock, the pinned objective and the key strip](docs/phone-terminal.webp) |

## Architecture

```mermaid
flowchart LR
    Browser(["Browser"])

    subgraph GH["GitHub"]
        direction TB
        Repo["main branch"]
        Tests["tests.yml<br/>CI on every push"]
        Deploy["deploy-worker.yml<br/>redeploys the Worker"]
        Backup["backup-d1.yml<br/>daily D1 export"]
    end

    Pages["GitHub Pages<br/>static site"]

    subgraph CF["Cloudflare"]
        direction TB
        DNS["DNS + DNSSEC<br/>jmayo-dev.com"]
        Worker["Worker<br/>linux-lab-api"]
        D1[("D1<br/>users · progress · health_log")]
        Cron["Cron triggers<br/>nightly sweep + 15-min health check"]
    end

    Terraform["Terraform<br/>main.tf"]
    Webhook[("Discord webhook")]

    Browser -->|HTTPS| DNS --> Pages
    Browser <-->|"fetch /api/*"| Worker
    Worker <--> D1
    Cron --> Worker
    Cron -.->|on failure| Webhook

    Repo --> Tests
    Repo --> Deploy --> Worker
    Repo --> Backup --> D1
    Terraform -->|applies| DNS
```

## How it works

- **A simulated Linux server in JavaScript.** `js/shell.js` implements a filesystem, users and permissions, processes, a command table and a pipe-capable parser. `js/script.js` interprets bash-like scripts (variables, `if`, `for`, functions). `js/netsim.js` simulates a network with services, a firewall and remote machines.
- **Lessons check state, not text.** Each lesson or scenario defines a `check(view)` function that inspects the simulated machine, so any correct way of solving a task counts.
- **No dependencies and no build step.** The site is static files, so any static host works. A zero-dependency Node server and a Dockerfile are included for local use.
- **Cache busting.** `npm run bump-version` rewrites the `?v=` query strings so returning visitors always load the current code.
- **Accounts without a database you have to trust.** `js/auth.js` derives a key from the password with 600,000 rounds of PBKDF2 and sends only that; the password itself never crosses the network. The optional Worker in `worker/` stores a salted hash of that key, a salted hash of the recovery phrase, and the list of finished lesson ids. Progress is merged as a union, so two devices can never overwrite each other's work. When the network is unavailable the lab keeps working offline and syncs when it returns.

## Testing

`npm test` runs eight suites, and the same command runs in GitHub Actions on every push:

- **solutions:** the reference solution of every tutorial item is replayed and must pass.
- **server:** every lesson, scenario and project of the Server Administration course must start unsolved and be solved by its own hint, and about 45,000 malformed commands must not crash the new tools.
- **fuzz:** about 190,000 random and malformed commands must never crash the shell.
- **i18n:** every language must have every text key.
- **practice:** all 21 scenarios must be solvable by following their hints, the reference solution must trigger no time penalties, every kind of mistake must be reachable, and the rigged scenario must stay unwinnable without its hidden fix.
- **clock:** the countdown, alerts, penalties and game-over logic are tested with a fake clock in all seven languages.
- **auth:** the account API is driven directly with an in-memory database and a fake clock: registration, sign-in, rate limiting, session expiry, recovery phrases, progress merging, input validation, CORS and account deletion.

- **labs:** asking for, approving and suspending access to real servers, and the signed tokens.

The lab host has its own tests in `labserver/tests`, including one suite that attacks real containers. GitHub Actions runs both when `labserver/` changes.

## Run it locally

Option 1, Windows: double-click `start.bat`. It starts the server and opens your browser.

Option 2, any terminal (needs Node.js 18+):

    npm start

Then open http://localhost:8080.

Option 3, Docker (serves the site with nginx, the same way you would host it):

    docker build -t linux-lab .
    docker run -p 8080:80 linux-lab

## Deploy

The site is plain static files (`index.html`, `css/`, `js/`), so any static host works. It is published with GitHub Pages: push to the main branch and the site updates after a minute or two. Run `npm run bump-version` before pushing so browsers fetch the new files instead of cached ones.

Accounts are optional and deployed separately. Without them the lab still runs, and the sign-in screen says plainly that progress stays in that browser. The account API is live on a Cloudflare Worker backed by D1, and a GitHub Actions workflow (`.github/workflows/deploy-worker.yml`) redeploys it automatically on every push that touches `worker/` — no manual `wrangler deploy` needed day to day. See [worker/README.md](worker/README.md) for the setup from scratch, the CI/CD workflow, and what the database does and does not hold.

Its uptime is tracked, not just assumed: a scheduled health check logs to the database every 15 minutes, visible at [status.html](status.html), with an optional webhook alert on failure. The database itself is backed up daily by `.github/workflows/backup-d1.yml`; see [docs/DR-RUNBOOK.md](docs/DR-RUNBOOK.md) for the restore procedure.

DNS is managed as code with Terraform (`terraform/`): the domain's A/CNAME records and DNSSEC are declared in `main.tf` and applied through the Cloudflare provider, rather than edited by hand in the dashboard.

## Security

- **DNSSEC** is enabled on the domain.
- **Two-factor auth** protects both the Cloudflare and GitHub accounts behind this project (hardware security key and passkeys).
- **GitHub Advanced Security** is on for the repo: secret scanning with push protection (blocks a commit containing a recognized secret before it reaches GitHub), Dependabot alerts and security updates, and private vulnerability reporting.
- **A branch ruleset on `main`** restricts deletions, blocks force pushes, and requires the test suite to pass before merging.

## Project structure

    index.html          page skeleton
    css/styles.css      theme tokens (light and dark), layout and components
    js/app.js           wiring: login, sidebar, lessons, hints, exams, saved progress
    js/terminal.js      terminal input and output
    js/shell.js         simulated filesystem, users, processes and command table
    js/script.js        bash-like script interpreter
    js/netsim.js        simulated network, services, firewall and remote machines
    js/chapters.js      chapters and what unlocks them
    js/lessons.js       Chapter 1; chapter2-9.js hold the other chapters and the final scenarios
    js/servercourse.js  the Server Administration course; srv-*.js hold its lessons and readings
    js/opsim.js         simulated systemd units, nginx sites, certificates, archives and rsync
    js/adminsim.js      simulated disks, VPN, NAT, auditing, monitoring, Git, Ansible, Restic, Kubernetes, VMs
    js/cloudsim.js      simulated AWS CLI, jq, Docker and Terraform
    js/practice.js      the 20 practice scenarios and the Impossible bonus scenario
    js/clock.js         countdown, alerts and mistake penalties
    js/doomsday.js      the game-over screen (canvas, SVG and Web Audio)
    js/finale.js        the victory celebration
    js/mc.js            midterm and final exam questions; mcwhy.js explains each answer
    js/auth.js          accounts and cross-device sync; config.js names the API, words.js the phrase list
    js/i18n*.js         translations; messages.js holds terminal messages
    worker/             optional Cloudflare Worker + D1 account API, with its own README
    labserver/          optional host for real Linux containers: Fastify, Docker, WebSockets
    js/reallab.js       the browser window for it; vendor/xterm is the terminal it uses
    status.html         live uptime status for the account API, reading worker/'s /api/status
    terraform/          DNS and DNSSEC for the domain, managed as code with the Cloudflare provider
    docs/DR-RUNBOOK.md  how the account database is backed up and restored
    .github/workflows/  CI (tests.yml), CD (deploy-worker.yml) and a daily D1 backup (backup-d1.yml)
    tests/              the eight test suites
    docs/               screenshots used in this README
    server.js           zero-dependency local server
    Dockerfile          nginx image for deployment

## Extend it

- New lesson: add an object `{ id, title, body, task, hint, check(view) }` to a chapter's `items`.
- New command: add a function to `commands` in `js/shell.js`.
- New translation: add the text to the matching i18n file; anything missing falls back to English.

## Security audit

An independent penetration test of the whole jmayo-dev.com labs suite on **24 December 2026** found **no exploitable vulnerabilities** across the four apps or either Cloudflare Worker: 103 checks against the real server code passed, and the client code is free of DOM-based XSS. The full write-up — methodology, results per component, and the low-severity hardening items — is in [SECURITY-AUDIT-2026-12-24.md](SECURITY-AUDIT-2026-12-24.md).

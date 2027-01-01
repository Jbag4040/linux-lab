# Linux Lab

**Learn Linux by doing it, right in your browser.** Linux Lab is an interactive trainer for aspiring network administrators: a lesson on one side, a simulated terminal on the other. After every command the lab checks the state of the simulated server, so learners get instant feedback and cannot break anything. When they are ready for the real thing, approved learners can open **a real Ubuntu server** in the same browser window.

**Live demo: https://jbag4040.github.io/linux-lab/**

![Linux Lab landing page](docs/landing.webp)

## Why I built it

I wanted to learn Linux properly, and most tutorials let you read without ever running anything. So I built the trainer I wished I had: a browser-based lab where every lesson is a task you complete in a working terminal, and every mistake teaches you something. It is also a design and engineering exercise. It is a complete product with no framework and no build step: plain HTML, CSS and ES modules. The only library in the site is xterm.js, which is stored in the repository and loaded only when somebody opens a real server.

## What it does

- **Tutorial mode.** 8 chapters (basics, files and text, users and permissions, processes, remote access, advanced networking, shell scripting, troubleshooting). Each has lessons, 3 hands-on scenarios and a quiz. Lessons unlock in order. A midterm and a final exam test what you learned and explain every wrong answer, with a link back to the lesson that teaches it.
- **Server Administration.** A second, separate course for people who want to do this for a living. It follows a skills guide for remote Linux administration in eleven chapters (core administration, remote management, networking, security, monitoring, automation, AWS, backup and recovery, containers and virtualization, professional skills, difficult customers) and ends with a home-lab project. 81 hands-on lessons and scenarios cover systemd units, nginx, TLS, jump hosts, tunnels, WireGuard, VLANs, NAT, SELinux, MFA, auditing, Prometheus, Grafana, Git, Ansible, Terraform, the AWS CLI, Restic, PostgreSQL dumps, Docker Compose, Kubernetes and KVM. All of it is simulated in the browser, so nothing can break and nothing costs money. Everything is available in all seven languages: titles, explanations, tasks and goals. Commands and file names stay as they are on a real server.
- **Difficult customers.** The other half of the job: five conversations (somebody shouts, somebody is afraid, somebody knows better, a request that you must refuse, a mistake that was yours) and two scenarios in which you talk to a person and repair the server at the same time. Every answer shows how the other person reacts, and why.
- **A work record, and a page for employers.** Every solved scenario becomes a line that can stand in a résumé, with the date and a note if it was solved without hints. The record can be printed or shared as a link that carries everything in itself. The page for employers says what a record shows, what it does not show, and how to check it in ten minutes.
- **Field Guide.** All commands with one line each, the numbers that nobody remembers (permissions, signals, exit codes, ports), and sentences for difficult moments, in all seven languages.
- **No account needed to try it.** A guest starts with one click, and the progress moves into the account if one is created later.
- **Real servers.** Approved learners can press **Real server** in the Server Administration course and get their own Ubuntu 24.04 container, with a real terminal in the browser. It runs on a cloud server that I set up and manage, has no network and no root access, and is deleted after 15 idle minutes or two hours. See [Real servers](#real-servers) below.
- **Tickets, pass or fail.** 80 tickets in six levels: the help desk, difficult customers, the server room, the network, containers and the cloud, and bad days. In ten of them the learner also has to find the right words for somebody who is angry, ashamed, or only pretending to be a colleague. Somebody describes a problem in their own words, nobody names a command, and nothing is checked before the learner hands it in. Every sound way passes, and most tickets also check that nothing else was damaged. Opening the solution ends the attempt.
- **Daily review.** Finished lessons come back after 1, 3, 7, 16, 35 and 90 days, with the task alone. Whoever needs the explanation sees the lesson again tomorrow.
- **Short test.** Whoever knows a chapter already solves three of its tasks without hints, and the chapter counts as done. The exams stay.
- **Interview practice and the exam page.** Eight questions with strong answers, and a table that shows what fits CompTIA Linux+ and what does not. The percentages were checked on 31 December 2026 (`js/pages.js`, `EXAM`) and have to be checked again now and then.
- **"Something is wrong here".** A button on every lesson sends a report without an account and without a name. The owner reads the reports in the console of the start page.
- **A page for native speakers** (`#translate`): every text next to the English one, with a button to report what sounds wrong. The translations have not been checked by native speakers yet.
- **Practice scenarios.** 20 story-driven problems across four difficulty levels, such as a missing file, a sleeping web server, a runaway process and a broken firewall. Each has staged objectives and three progressive hints.
- **Impossible bonus scenario.** A timed incident-response mission that unlocks after the 20 scenarios. It has a countdown clock, misleading alerts in the terminal, and a time penalty for every wrong move. It is a no-win scenario in the spirit of the Kobayashi Maru, so doing everything right is not enough. Run out of time and a doomsday screen plays.
- **Seven languages.** English, Spanish, German, Latin, Thai, Japanese and Chinese. Lessons, hints, quizzes and terminal messages are translated. Command names, flags and paths stay literal, as they would on a real server.
- **Accounts that follow you.** Register with a username and password and the lab remembers where you are, so you can start a chapter on a laptop and finish it on a phone. No email address is asked for, nothing is tracked, and the password is stretched in the browser so it never leaves the device. A forgotten password is recovered with a six-word phrase shown once at sign-up. The account server is an optional Cloudflare Worker you host yourself; with none configured the same screens create accounts in the browser instead.
- **Built for a phone, not just shrunk to fit.** On a narrow screen the lesson and the terminal become two panes you switch between, the chapter outline becomes a drawer, the current task stays pinned above the terminal while you type, and a key strip puts `Tab`, `|`, `~`, `/` and command history one tap away instead of three keyboard layers deep. The terminal tracks the on-screen keyboard rather than hiding behind it.
- **Light and dark themes** that follow the operating system, and keyboard focus rings throughout. Animations respect the reduced-motion setting.

| Lesson with live checking | Practice scenario in dark mode |
| --- | --- |
| ![A tutorial lesson with the simulated terminal](docs/lesson.webp) | ![A practice scenario with staged objectives](docs/scenario-dark.webp) |

## Real servers

The lessons are simulated on purpose, but server administration is a job on real machines. So the lab can also hand out real ones.

![A real Ubuntu 24.04 container in the browser](docs/real-server.webp)

1. A signed-in learner presses **Ask for access**, and I approve each person by name.
2. The account server (Cloudflare Worker) signs a pass that is valid for five minutes.
3. The lab host, on an Ubuntu server in Oracle Cloud, checks the pass and starts one Docker container for that person.
4. The browser connects to it over a WebSocket. All traffic arrives through a Cloudflare Tunnel, so the server has no port open to visitors.

| What could go wrong | What prevents it |
| --- | --- |
| A stranger starts a server | Every person is approved by name |
| A pass is stolen | Passes live five minutes, and a terminal ticket works once, within 30 seconds |
| Somebody breaks out of the container | No root, no capabilities, no setuid programs, a read-only system, seccomp and user namespaces |
| The server is used to attack others | The containers have no network at all |
| One learner slows down the rest | Limits on memory, processor, processes, storage and time |
| The lab server itself is taken over | It holds only a public key, so it cannot create passes, and it never sees passwords or accounts |

A new server is set up with one script, `labserver/setup.sh`. The full guide is in [labserver/README.md](labserver/README.md), and the design decisions are in [docs/REAL-LABS-PLAN.md](docs/REAL-LABS-PLAN.md).

**Where it stands:** live since 30 December 2026 on a temporary server. It will move to a free, permanent Arm server when Oracle has one available. If the lab server is off, the site says so and every lesson keeps working.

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

The look is meant to feel like a well-made technical book rather than a school exercise.

- **Artwork from the subject itself.** Every lesson, reading and scenario has its own picture: 367 of them, and no two are the same. A filesystem is a radial tree with one path followed to its file, address space is a Hilbert curve, SSH keys are the line engraving of a banknote, a firewall is traffic that ends at a wall. JavaScript draws them on a canvas from the id of the lesson, so there are no image files to download, and a picture looks the same on every visit.
- **Two inks.** Petrol for text and buttons, and copper for the path to follow: the highlighted line in the artwork, the lesson you are in, the task to do. Each chapter has its own muted tint. A test checks that text has a contrast of at least 4.5:1 in both themes.
- **A typeface for reading.** [Atkinson Hyperlegible](https://www.brailleinstitute.org/freefont/) was made by the Braille Institute for readers with low vision, and similar characters are easy to tell apart in it. That matters in a terminal, where `0` and `O` or `1` and `l` are different commands. It is served from this site, so no font service sees the visitors.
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
        LabTests["labserver.yml<br/>attacks real containers, x86 + Arm"]
    end

    Pages["GitHub Pages<br/>static site"]

    subgraph CF["Cloudflare"]
        direction TB
        DNS["DNS + DNSSEC<br/>jmayo-dev.com"]
        Worker["Worker<br/>linux-lab-api"]
        D1[("D1<br/>users · progress · lab_access · health_log")]
        Cron["Cron triggers<br/>nightly sweep + 15-min health check"]
        Tunnel["Tunnel<br/>labs.jmayo-dev.com"]
    end

    subgraph OCI["Oracle Cloud, Ubuntu 24.04"]
        direction TB
        Host["Lab host<br/>Node + Fastify"]
        Docker["Docker<br/>one container per learner"]
    end

    Terraform["Terraform<br/>main.tf"]
    Webhook[("Discord webhook")]

    Browser -->|HTTPS| DNS --> Pages
    Browser <-->|"fetch /api/*"| Worker
    Worker <--> D1
    Browser <-->|"signed pass, then terminal (WSS)"| Tunnel <--> Host --> Docker
    Cron --> Worker
    Cron -.->|on failure| Webhook

    Repo --> Tests
    Repo --> Deploy --> Worker
    Repo --> Backup --> D1
    Repo --> LabTests
    Terraform -->|applies| DNS
```

## How it works

- **A simulated Linux server in JavaScript.** `js/shell.js` implements a filesystem, users and permissions, processes, a command table and a pipe-capable parser. `js/script.js` interprets bash-like scripts (variables, `if`, `for`, functions). `js/netsim.js` simulates a network with services, a firewall and remote machines.
- **Lessons check state, not text.** Each lesson or scenario defines a `check(view)` function that inspects the simulated machine, so any correct way of solving a task counts.
- **No build step.** The site is static files, so any static host works. A zero-dependency Node server and a Dockerfile are included for local use.
- **Cache busting.** `npm run bump-version` rewrites the `?v=` query strings so returning visitors always load the current code.
- **Accounts without a database you have to trust.** `js/auth.js` derives a key from the password with 600,000 rounds of PBKDF2 and sends only that; the password itself never crosses the network. The optional Worker in `worker/` stores a salted hash of that key, a salted hash of the recovery phrase, and the list of finished lesson ids. Progress is merged as a union, so two devices can never overwrite each other's work. When the network is unavailable the lab keeps working offline and syncs when it returns.

## Testing

`npm test` runs thirteen suites, and the same command runs in GitHub Actions on every push:

- **solutions:** the reference solution of every tutorial item is replayed and must pass.
- **server:** every lesson, scenario and project of the Server Administration course must start unsolved and be solved by its own hint, and about 45,000 malformed commands must not crash the new tools.
- **fuzz:** about 190,000 random and malformed commands must never crash the shell.
- **i18n:** every language must have every text key. All 95 texts of the Server Administration course are compared with the English ones in six languages: same structure, same commands, same numbers. The exercises that ask for a message in your own words must accept all seven languages.
- **pages:** the work record, the page for employers and the Field Guide have the same texts in seven languages, every scenario has its line for a résumé, and a shared link gives back exactly what was put in, even if somebody has cut or changed it.
- **practice:** all 21 scenarios must be solvable by following their hints, the reference solution must trigger no time penalties, every kind of mistake must be reachable, and the rigged scenario must stay unwinnable without its hidden fix.
- **tickets:** each of the 80 tickets starts unsolved, its own solution passes, and 163 tempting wrong ways (such as `chmod 777`) fail. All texts exist in seven languages with the same commands in them.
- **runs:** the daily review and the short test, the exam page, the interview questions, and the page for native speakers, which must show a translation for every one of about 14,000 texts.
- **reports:** the limit, the cleaning of the text, and that only the admin key can read or delete reports.
- **clock:** the countdown, alerts, penalties and game-over logic are tested with a fake clock in all seven languages.
- **auth:** the account API is driven directly with an in-memory database and a fake clock: registration, sign-in, rate limiting, session expiry, recovery phrases, progress merging, input validation, CORS and account deletion.
- **labs:** asking for, approving and suspending access to real servers, and the signed tokens.
- **art:** every lesson must have its own picture, two in a row must not show the same subject, and the text colors must be readable in both themes.

`npm run test:browser -- firefox` plays the lab in a real browser as a guest: it opens every lesson in English and in a second language, solves the server course and the practice scenarios through the page, and looks for errors and for text that does not fit. GitHub Actions runs it in Chromium, Firefox, WebKit (the engine of Safari) and WebKit in the size of an iPhone.

The lab host has its own tests in `labserver/tests`, including one suite that attacks real containers: it tries to become root, reach the network, fill the memory and the disk, and start too many processes. GitHub Actions runs them on x86 and on Arm whenever `labserver/` changes.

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

The real servers need a machine of their own. `labserver/setup.sh` turns a fresh Ubuntu 24.04 server into a lab host: Docker with user namespaces, a checksum-verified Node.js, a systemd service, automatic security updates, a monthly rebuild of the student image, and the Cloudflare Tunnel. See [labserver/README.md](labserver/README.md). To switch the feature off, empty `LAB_BASE` in `js/config.js`.

DNS is managed as code with Terraform (`terraform/`): the domain's A/CNAME records and DNSSEC are declared in `main.tf` and applied through the Cloudflare provider, rather than edited by hand in the dashboard.

## Security

- **DNSSEC** is enabled on the domain.
- **Two-factor auth** protects both the Cloudflare and GitHub accounts behind this project (hardware security key and passkeys).
- **GitHub Advanced Security** is on for the repo: secret scanning with push protection (blocks a commit containing a recognized secret before it reaches GitHub), Dependabot alerts and security updates, and private vulnerability reporting.
- **A branch ruleset on `main`** restricts deletions, blocks force pushes, and requires the test suite to pass before merging.
- **The lab server** has no port open to visitors, is reached only with an SSH key, and gives learners locked-down containers. See [Real servers](#real-servers).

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
    js/tickets.js       the first 30 tickets and the list of all 80, with solutions and tempting wrong ways; tickets-more.js has the others, tickets-lib.js the helpers; i18n-tickets-*.js are the translations
    js/runs.js          which lessons come back in the daily review, and the short test
    js/report.js        the dialog for reports; worker/src/reports.js receives them
    js/srv-people.js    the chapter on difficult customers; i18n-people-*.js are its translations
    js/pages.js         work record, page for employers, Field Guide; i18n-pages-*.js are their texts
    js/art.js           draws the artwork; art-map.js gives each lesson its subject, scenery.js puts it on the page
    js/clock.js         countdown, alerts and mistake penalties
    js/doomsday.js      the game-over screen (canvas, SVG and Web Audio)
    js/finale.js        the victory celebration
    js/mc.js            midterm and final exam questions; mcwhy.js explains each answer
    js/auth.js          accounts and cross-device sync; config.js names the API, words.js the phrase list
    js/i18n*.js         translations; messages.js holds terminal messages. i18n-srv-*.js (Server Administration) are fetched only for the chosen language
    manifest.webmanifest, icons/  the app icon and name, for installing Linux Lab on a phone or computer
    worker/             optional Cloudflare Worker + D1 account API, with its own README
    labserver/          the host for real Linux containers: Fastify, Docker, WebSockets, and its setup script
    js/reallab.js       the browser window for it; vendor/xterm is the terminal it uses, vendor/fonts the typeface
    status.html         live uptime status for the account API, reading worker/'s /api/status
    terraform/          DNS and DNSSEC for the domain, managed as code with the Cloudflare provider
    docs/REAL-LABS-PLAN.md  design decisions and status of the real servers
    docs/DR-RUNBOOK.md  how the account database is backed up and restored
    .github/workflows/  CI (tests.yml), CD (deploy-worker.yml), a daily D1 backup (backup-d1.yml) and the container tests (labserver.yml)
    tests/              the test suites
    docs/               screenshots used in this README
    server.js           zero-dependency local server
    Dockerfile          nginx image for deployment

## Extend it

- New lesson: add an object `{ id, title, body, task, hint, check(view) }` to a chapter's `items`.
- New command: add a function to `commands` in `js/shell.js`.
- New translation: add the text to the matching i18n file; anything missing falls back to English.

## Security audit

An independent penetration test of the whole jmayo-dev.com labs suite on **24 December 2026** found **no exploitable vulnerabilities** across the four apps or either Cloudflare Worker: 103 checks against the real server code passed, and the client code is free of DOM-based XSS. The full write-up — methodology, results per component, and the low-severity hardening items — is in [SECURITY-AUDIT-2026-12-24.md](SECURITY-AUDIT-2026-12-24.md).

The real servers were added on 30 December 2026, after that audit, so it does not cover them. They have automated attack tests of their own, but no independent review yet.

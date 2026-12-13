# Linux Lab

A browser-based Linux trainer for aspiring network administrators: lessons on one side, a simulated terminal on the other. Every lesson checks the state of the simulated server after each command, so learners get instant feedback.
It runs on any OS with a modern browser, and the terminal is simulated, so visitors never touch a real system.

Live site: https://jbag4040.github.io/linux-lab/

## What is inside

- 8 chapters (basics, files and text, users and permissions, processes, remote access, advanced networking, shell scripting, troubleshooting). Each chapter has lessons, 3 hands-on scenarios and a quiz.
- A 20-question midterm (unlocks Chapter 5) and a 30-question final exam (unlocks 3 final scenarios). Both need 70% to pass and explain every wrong answer, with a link back to the lesson that teaches it.
- Progressive hints (3 per lesson or scenario).
- 7 languages: English, Spanish, German, Latin, Thai, Japanese, Chinese.
- Progress is saved in the browser, separately for each username.

## Run it on Windows

Option 1, double-click: open `start.bat`. It starts the server and opens your browser.

Option 2, Git Bash or any terminal (needs Node.js 18+):

    npm start

Then open http://localhost:8080.

Option 3, Docker (serves the site with nginx, the same way you would host it):

    docker build -t linux-lab .
    docker run -p 8080:80 linux-lab

## Share it with the public

The site is plain static files (index.html, css/, js/), so any static host works. It is published with GitHub Pages: push to the main branch and the site updates after a minute or two.

Before pushing a change, run `npm run bump-version` once. It rewrites the version query string (`?v=...`) on the script tag in `index.html` and on every internal import in `js/`, so a browser that already has the old files cached fetches the new ones instead of silently running stale code. It only edits those query strings — the site runs the same with or without it, so there's nothing to install or configure.

## Structure

    index.html          page skeleton
    css/styles.css      layout and theme tokens (light and dark)
    js/app.js           wiring: login, sidebar tree, lessons, hints, exams, saved progress
    js/terminal.js      terminal input and output
    js/shell.js         simulated filesystem, users and command table
    js/script.js        bash-like script interpreter (variables, if, for, functions)
    js/netsim.js        simulated network, services, firewall and remote machines
    js/chapters.js      list of chapters and what unlocks them
    js/lessons.js       Chapter 1 lessons; scenarios.js and exams.js hold its scenarios and the quizzes
    js/chapter2-9.js    Chapters 2 to 8 and the final scenarios
    js/mc.js            midterm and final exam questions; mcwhy.js explains each answer
    js/hintsteps.js     command outlines for the first two hint levels
    js/i18n*.js         translations; messages.js holds terminal messages
    server.js           zero-dependency local server
    Dockerfile          nginx image for deployment
    start.bat           Windows double-click launcher

## Extend it

- New lesson: add an object `{ id, title, body, task, hint, check(view) }` to a chapter's `items`.
- New command: add a function to `commands` in js/shell.js.
- New translation: add the text to the matching i18n file; anything missing falls back to English.

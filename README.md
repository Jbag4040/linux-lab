# Linux Lab

A browser-based Linux trainer: lessons on one side, a simulated terminal on the other. Each lesson checks the shell state after every command.
It runs on any OS with a modern browser, and the terminal is simulated, so visitors never touch a real system.

## Run it on Windows

Option 1, double-click: open `start.bat`. It starts the server and opens your browser.

Option 2, Git Bash or any terminal (needs Node.js 18+):

    npm start

Then open http://localhost:8080.

Option 3, Docker (serves the site with nginx, the same way you would host it):

    docker build -t linux-lab .
    docker run -p 8080:80 linux-lab

## Share it with the public

The site is plain static files (index.html, css/, js/), so any static host works: GitHub Pages, Netlify, or Cloudflare Pages. Push the folder to a Git repository and connect it to one of them for a public link.

## Structure

    index.html        page skeleton
    css/styles.css    layout and theme tokens (light and dark)
    js/app.js         wiring, lesson navigation, saved progress
    js/terminal.js    terminal input and output
    js/shell.js       simulated filesystem and command table
    js/lessons.js     lesson content as plain data
    server.js         zero-dependency local server
    Dockerfile        nginx image for deployment
    start.bat         Windows double-click launcher

## Extend it

- New lesson: add an object to js/lessons.js
- New command: add a function to `commands` in js/shell.js

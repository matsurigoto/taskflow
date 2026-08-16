# TaskFlow

A small task-list app, used as the practice project for the **Claude Code 實戰工作坊** hands-on labs. It's a tiny Node.js / Express app on purpose — small enough to explore in a few minutes, but with a real web server, a REST API, a CLI, a frontend, and a test suite.

## Structure

```
taskflow/
├── src/
│   ├── server.js       # Express app entry point
│   ├── routes/tasks.js # REST API for tasks
│   ├── store.js        # JSON-file-backed data layer (shared by server + CLI)
│   └── cli.js           # Command-line interface (taskflow list / add / done)
├── public/              # Static frontend (plain HTML/CSS/JS, no build step)
├── data/tasks.json      # Seed data
├── tests/store.test.js  # Unit tests for store.js (Node's built-in test runner)
└── package.json
```

## Setup

```bash
npm install
npm start        # web app at http://localhost:3000
npm test         # run the test suite
npm run cli -- list             # or: node src/cli.js list
npm run cli -- add "Buy milk"
```

## What's intentionally unfinished

This project is a starting point for the workshop labs, not a finished app. A few things are deliberately missing so there's something real to build during the course:

- The CLI (`src/cli.js`) has no `--version` flag.
- The frontend (`public/`) has no dark mode toggle.
- The test suite covers `src/store.js` but not the HTTP layer in `src/routes/tasks.js`.

See the workshop's hands-on lab handout for the exercises built around these gaps.

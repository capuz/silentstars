---
repo: "civitas-cerebrum/achilles"
name: "achilles"
description: "Autonomous Quality Assurance"
readmeQualityOk: true
url: "https://github.com/civitas-cerebrum/achilles"
homepage: "https://civitas-cerebrum.github.io/achilles/"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [66, 31]
stars: 6
forks: 5
openIssues: 15
closedIssues: 0
watchers: 0
contributors: 7
recentReleases: 2
createdAt: "2026-05-19T22:05:38Z"
lastCommitAt: "2026-12-04T04:34:50Z"
lastReleaseAt: "2026-11-09T12:44:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 79
undervaluedScore: 63
maintainers: ["Umutayb"]
openGraphImageUrl: "https://opengraph.githubassets.com/2d71eae55380e16da132fc5f71ec5dcd14fc8c4da737cdd5a6ce04651e3ca219/civitas-cerebrum/achilles"
---

# Achilles

**Point your coding agent at a web app. Get back a Playwright suite you own.**

Achilles is a QA team that lives inside your agent. Hand it a URL and it maps the app, writes the tests, hunts for bugs, and has every piece of work checked by a reviewer that did not write it. What lands in your repo is plain Playwright: specs that run with `npx playwright test`, no agent required.

It also takes the jobs nobody wants: a red suite after a refactor, a ticket that needs proof before it closes, a flaky test that fails one run in ten.

```text
you    /achilles onboard this project; the app runs at http://localhost:3000, login is in .env
       RUNNING  run 2026-11-01-a7c3   (you keep working, progress shows in the status line)

       ... inspector maps 9 journeys, author writes them, reviewer re-runs every one ...

       DONE  41 specs across 9 journeys, all green on 3 consecutive runs
             2 app bugs reported with reproductions (tests/e2e/docs/adversarial-findings.md)
             secrets moved to .env, committed in 6 commits
```

*An illustration of the flow; real counts depend on your app.*

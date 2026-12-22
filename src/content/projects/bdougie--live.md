---
repo: "bdougie/live"
name: "live"
description: ":microphone: The code that powers bdougie.live"
readmeQualityOk: true
url: "https://github.com/bdougie/live"
homepage: "https://bdougie.live"
language: "HTML"
languages: ["HTML", "JavaScript"]
languagePcts: [71, 28]
topics: ["twitch"]
stars: 26
forks: 9
openIssues: 16
closedIssues: 29
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2020-03-25T21:43:38Z"
lastCommitAt: "2026-12-22T20:12:01Z"
lastReleaseAt: "2021-07-29T16:22:05Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "legacy_hero"]
healthScore: 86
undervaluedScore: 37
maintainers: ["bdougie"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/250098104/debcb700-16ea-11eb-8002-8584d07fa2a3"
discussionCount: 1
---

# bdougie.live

A Next.js App Router blog backed by [public GitHub issues](https://github.com/bdougie/live/issues?q=is%3Aissue%20label%3Apublish).

## Local development

Use Node.js 22 and npm. No credentials or environment variables are required.

```sh
nvm use
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm test` for unit tests and
`npm run build && npm start` for a production preview.

## Browser tests

Install Playwright's Chromium browser once, then build the app and run the suite.

```sh
npx playwright install --only-shell chromium
npm run build
npm run test:e2e
```

Playwright runs the production build at desktop and mobile widths. It starts
isolated offline and live servers on ports 3170 and 3171. GitHub issues and
Twitch embeds use fixtures, so the tests need no credentials or live stream.
Rebuild after changing the app. To inspect a failed run, open its trace with
`npx playwright show-trace path/to/trace.zip`.

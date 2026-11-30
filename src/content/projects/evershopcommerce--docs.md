---
repo: "evershopcommerce/docs"
name: "docs"
description: "Document site"
readmeQualityOk: true
url: "https://github.com/evershopcommerce/docs"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [74]
stars: 5
forks: 25
openIssues: 3
closedIssues: 0
watchers: 2
contributors: 11
recentReleases: 0
createdAt: "2021-11-29T10:18:53Z"
lastCommitAt: "2026-11-30T15:21:43Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 74
undervaluedScore: 77
maintainers: ["treoden", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/a2ab9a8f5b837fd299da95ddc063be708bad26bb0eecee3d39c43e8ec500122a/evershopcommerce/docs"
---

# EverShop Documentation

Source of the [EverShop documentation site](https://evershop.io/docs), built with [Docusaurus 3](https://docusaurus.io/) and deployed by Netlify.

## Requirements

- Node.js 18 or newer
- npm (the repo uses `package-lock.json`)

## Local development

```bash
npm install
npm start
```

This starts the dev server with hot reload (http://localhost:3000 by default; use `npm start -- --port 3100` if that port is taken). It first regenerates `src/css/output.css` from Tailwind.

## Building

| Command | What it does |
| --- | --- |
| `npm run buildlocal` | Production build into `build/`. Use this to test locally. |
| `npm run serve` | Serves the `build/` folder. |
| `npm run build` | The deploy build. It also **moves** `_redirects`, `robots.txt` and the verification file out of the repo root into `build/`, so do not run it for local testing. |
| `npm run buildacc` | Acceptance build (uses `robots_acc.txt`). |
| `npm run check:sidebar` | After a build, checks that every hand-written link in the API sidebar points at a page and heading that exist. |
| `npm run tailwind:build` | Regenerates `src/css/output.css`. Runs automatically before `start` and the builds. |

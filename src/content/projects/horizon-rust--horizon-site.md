---
repo: "horizon-rust/horizon-site"
name: "horizon-site"
description: "playhorizon.dev: the website of Horizon (Minecraft: Java Edition in Rust)"
readmeQualityOk: true
url: "https://github.com/horizon-rust/horizon-site"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
stars: 10
forks: 20
openIssues: 3
closedIssues: 7
watchers: 0
contributors: 12
recentReleases: 0
createdAt: "2026-10-26T15:08:53Z"
lastCommitAt: "2026-12-29T18:02:21Z"
status: "thriving"
tags: ["hidden_gem", "funded", "fork_magnet"]
healthScore: 92
undervaluedScore: 61
maintainers: ["NikitaMGrimm", "ludovic111", "kacpherek"]
openGraphImageUrl: "https://opengraph.githubassets.com/39278fb66eaf054095ff7e9ac079714f7b613e8dc73f7322b0718a368444b379/horizon-rust/horizon-site"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/horizonrust"]
---

# Horizon's website

Live at **https://playhorizon.dev**. The game, the launcher and their developer docs are in
[horizon-rust/horizon](https://github.com/horizon-rust/horizon); this repository is only the site.

The site is a Next.js 16 app (App Router with Cache Components, React 19, Tailwind CSS 4), designed and developed by
Anthony S of [DezerX](https://dezerx.com).

## Working on it

You need Node 22 or newer.

```sh
git clone https://github.com/horizon-rust/horizon-site && cd horizon-site
npm ci
npm run dev                      # http://localhost:3000
npm run build && npm start       # the production build, as the host runs it
npm run lint
node scripts/site-routes-test.mjs http://localhost:3000  # against the running production build
```

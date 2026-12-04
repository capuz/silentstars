---
repo: "pikkerdev/time-tracker"
name: "time-tracker"
description: "time tracking software"
readmeQualityOk: true
url: "https://github.com/pikkerdev/time-tracker"
language: "Svelte"
languages: ["Svelte", "Kotlin"]
languagePcts: [42, 39]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-03-26T19:37:10Z"
lastCommitAt: "2026-12-04T20:32:37Z"
status: "thriving"
tags: []
healthScore: 87
undervaluedScore: 63
maintainers: ["rasmusraasuke", "KRSssssss", "Rig14"]
openGraphImageUrl: "https://opengraph.githubassets.com/b32bd9ffbc0f7fa9d37922f2fe3e4fd7167e489828e4b81ac284a0f428dc7aed/pikkerdev/time-tracker"
---

# Time Tracker

A simpler, less cluttered and more opinionated time management system - an alternative to [Kimai](https://www.kimai.org/) etc.

## Technical stack

Built with:
* [Database](https://github.com/pikkerdev/time-tracker/blob/HEAD/db): PostgreSQL
* [Backend](https://github.com/pikkerdev/time-tracker/blob/HEAD/src): Kotlin/Klite
* [Unit tests](https://github.com/pikkerdev/time-tracker/blob/HEAD/test): JUnit
* [Frontend](https://github.com/pikkerdev/time-tracker/blob/HEAD/ui): Svelte/TailwindCSS/TypeScript, including:
  * Internationalization
  * TypeScript types generation
  * Unit tests
* [Development config](https://github.com/pikkerdev/time-tracker/blob/HEAD/.env)

Prerequisites (install these first):
* JDK 25+
* Node 24+
* Docker

## Deployment

Deployed with [Kloud](https://github.com/angryziber/kloud): GitHub Actions build the image, push it to ghcr.io and run Kloud's `deploy-app.sh` on the server via ssh.
Prod-specific config is in [compose.deploy.yml](https://github.com/pikkerdev/time-tracker/blob/HEAD/compose.deploy.yml) and `.env.prod` in the `timetracker` directory on the server.

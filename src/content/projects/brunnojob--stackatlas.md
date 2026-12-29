---
repo: "brunnojob/stackatlas"
name: "stackatlas"
description: "Local-first developer control plane & context-switching cockpit. Pick up any project where you left off via the Execution Queue, see its next step, and map every domain, database, service & recurring cost — run npx stackatlas with zero login and zero API tokens."
readmeQualityOk: true
url: "https://github.com/brunnojob/stackatlas"
homepage: "https://stackatlas.me/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [86]
topics: ["argo-cd", "cli", "dashboard", "database-diagram", "developer-tools", "devops", "domain-management", "github-actions", "github-marketplace", "indexeddb"]
stars: 231
forks: 21
openIssues: 9
closedIssues: 41
watchers: 6
contributors: 13
recentReleases: 6
createdAt: "2026-12-09T19:55:56Z"
lastCommitAt: "2026-12-29T22:54:47Z"
lastReleaseAt: "2026-12-27T10:11:53Z"
status: "newborn"
tags: ["needs_contributors", "funded", "release_machine"]
healthScore: 94
undervaluedScore: 33
maintainers: ["brunnojob", "flaviomartil", "kanalia7355"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1490386021/2d96f4b3-5773-41f4-a013-9a29af446ba1"
fundingLinks: ["GITHUB:https://github.com/brunnojob"]
---

StackAtlas is the first tab you open before touching code. See where each project stopped, what its next step is, and which domains, databases, and services it depends on. It runs on localhost with zero login and zero API tokens. Your workspace stays in your browser's IndexedDB.

## Quick start

```sh
npx stackatlas
```

Use Node.js 22.12 or later. The CLI opens `http://localhost:4173` and uses the next free loopback port if 4173 is occupied. The same app is available at [https://stackatlas.me/](https://stackatlas.me/).

Use `--port` to set the starting port, `--host` to bind to a specific loopback address (`localhost`, `127.0.0.1`, `::1`, or any `127.x.y.z`), and `--no-open` to skip opening your browser. The `PORT` environment variable sets the same starting port when `--port` is not given; `--port` takes precedence over `PORT`, and both take precedence over the default port `4173`. If the starting port is busy, the CLI uses the next free loopback port.

```sh
npx stackatlas --port 4300 --no-open
npx stackatlas --host 127.0.0.1 --port 4300 --no-open
PORT=4300 npx stackatlas --no-open
```

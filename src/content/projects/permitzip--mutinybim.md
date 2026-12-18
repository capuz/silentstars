---
repo: "permitzip/mutinybim"
name: "mutinybim"
description: "Open-source building model engine. One shared kernel, trade add-ons, and a script-first tool server so people and AI agents can edit the same model together."
readmeQualityOk: true
url: "https://github.com/permitzip/mutinybim"
homepage: "https://mutinybim.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["aec", "architecture", "bim", "engineering", "ifc", "mcp", "mep", "typescript"]
stars: 185
forks: 71
openIssues: 154
closedIssues: 314
watchers: 2
contributors: 30
recentReleases: 10
createdAt: "2026-11-09T18:33:36Z"
lastCommitAt: "2026-12-18T15:09:20Z"
lastReleaseAt: "2026-11-10T23:36:46Z"
status: "newborn"
tags: ["needs_contributors", "release_machine"]
healthScore: 92
undervaluedScore: 35
maintainers: ["keneek", "johnpetersen-create", "ReverseZoom2151"]
openGraphImageUrl: "https://opengraph.githubassets.com/35437c2de442cdfdb704d0d1a8556ab6712d1c08a6328765402e8654a6217bff/permitzip/mutinybim"
discussionCount: 1
---

# MUTINY

Open-source BIM software

## Download and run MUTINY locally

You need [Node.js](https://nodejs.org/) 22.13 or newer.

**Download** — [clone](https://github.com/permitzip/mutinybim), grab a
[ZIP of `main`](https://github.com/permitzip/mutinybim/archive/refs/heads/main.zip),
or pick a tagged build from
[Releases](https://github.com/permitzip/mutinybim/releases):

```bash
git clone https://github.com/permitzip/mutinybim.git
cd mutinybim
```

**Install and run** the in-memory editor demo (no database, Docker, accounts,
or keys):

```bash
npm install
npm run demo
```

Open <http://127.0.0.1:3095>.

**Or run the full stack in Docker** (Postgres, model server, local sign-in,
editor):

```bash
docker compose up --build
```

Open <http://localhost:3095/m/demo?view=plan>.

**Hosted (no install):** [https://app.mutinybim.com](https://app.mutinybim.com)

---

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
stars: 179
forks: 65
openIssues: 110
closedIssues: 238
watchers: 2
contributors: 29
recentReleases: 10
createdAt: "2026-11-09T18:33:36Z"
lastCommitAt: "2026-12-16T14:31:12Z"
lastReleaseAt: "2026-11-10T23:36:46Z"
status: "newborn"
tags: ["needs_contributors", "release_machine"]
healthScore: 92
undervaluedScore: 35
maintainers: ["keneek", "ReverseZoom2151", "sc-frederick"]
openGraphImageUrl: "https://opengraph.githubassets.com/46ce4bfb26d6bdb840a154cb76eba5864a6ac8587536b13dd6dc3fac56099cd0/permitzip/mutinybim"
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

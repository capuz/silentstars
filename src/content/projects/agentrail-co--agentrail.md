---
repo: "agentrail-co/agentrail"
name: "agentrail"
description: "Open-core Agent Experience platform — 139-check Agent Readiness CLI, GitHub Action, agent simulations, and journey analytics"
readmeQualityOk: true
url: "https://github.com/agentrail-co/agentrail"
homepage: "https://www.agentrail.co"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["a2a", "agent-analytics", "agent-evals", "agent-readiness", "ai-agents", "cli", "developer-tools", "docker-compose", "github-action", "llms-txt"]
stars: 24
forks: 6
openIssues: 7
closedIssues: 1
watchers: 2
contributors: 3
recentReleases: 1
createdAt: "2026-12-13T20:41:24Z"
lastCommitAt: "2026-12-16T10:23:02Z"
lastReleaseAt: "2026-12-15T08:30:41Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 70
undervaluedScore: 39
maintainers: ["rajharsh81070", "GoyalSidhant"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1495477223/8cfd25e0-9622-4e06-894c-6095b6201ffd"
discussionCount: 0
promoted: true
postedAt: "2026-12-15T10:17:40.353Z"
---

The open-core Agent Experience platform. Start with one command, <code>agentrail check</code>: a 139-check Agent Readiness scan with no signup. Then gate every pull request with the GitHub Action, run agent simulations, and link agent journeys in self-hosted, Apache-2.0 Agentrail Core. Agentrail Cloud adds hosted simulations and journey analytics, and Actor Trust.

---

## Quickstart

### 1. Check any site with the CLI (no signup, no Docker)

Requires Node.js 22.12.0 or newer.

```bash
npx agentrail-cli check https://example.com
```

Works on production, a PR preview, or your local dev server (`npx agentrail-cli check http://localhost:3000`). Prefer a global install? Run `npm i -g agentrail-cli`, then `agentrail check <url>`.

Prints an overall score, the top fixes ranked by score gain, and a ready-to-paste prompt for your coding agent (`--fix-prompt`). Want to test it right away? Start the bundled synthetic site in [`examples/demo-site`](https://github.com/agentrail-co/agentrail/blob/HEAD/examples/demo-site/server.mjs) (`node examples/demo-site/server.mjs`) and run `npx agentrail-cli check http://127.0.0.1:4321`.

Prefer running from a coding agent? There are two sets of skills:

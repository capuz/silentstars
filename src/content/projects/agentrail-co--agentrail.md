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
stars: 13
forks: 4
openIssues: 8
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2026-12-13T20:41:24Z"
lastCommitAt: "2026-12-15T08:30:22Z"
lastReleaseAt: "2026-12-15T08:30:41Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 68
undervaluedScore: 43
maintainers: ["rajharsh81070", "GoyalSidhant"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1495477223/8cfd25e0-9622-4e06-894c-6095b6201ffd"
discussionCount: 0
promoted: true
postedAt: "2026-12-15T10:17:40.353Z"
---

Apache-2.0 open-source Agentrail Core, 139-check Agent Readiness CLI, and GitHub Action — run locally, in CI, or self-hosted with no signup.

---

## Quickstart

### 1. Check any site with the CLI (no signup, no Docker)

Requires Node.js 22.12.0 or newer.

```bash
npx agentrail-cli check http://localhost:3000
```

Works on your local dev server, a PR preview, or production (`npx agentrail-cli check https://docs.example.com`). Prefer a global install? Run `npm i -g agentrail-cli`, then `agentrail check <url>`.

Prints an overall score, the top fixes ranked by score gain, and a ready-to-paste prompt for your coding agent (`--fix-prompt`). Want to test it right away? Start the bundled synthetic site in [`examples/demo-site`](https://github.com/agentrail-co/agentrail/blob/HEAD/examples/demo-site/server.mjs) (`node examples/demo-site/server.mjs`) and run `npx agentrail-cli check http://127.0.0.1:4321`.

Prefer running from a coding agent? Install [Agentrail's Agent Skills](https://github.com/agentrail-co/agentrail-skills) with `npx agentrail-skills@latest` (`agentrail-getting-started` for guided setup, `agentrail-check-readiness` for public readiness checks).

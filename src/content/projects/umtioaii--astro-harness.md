---
repo: "UmTioAii/ASTRO-Harness"
name: "ASTRO-Harness"
description: "Multi-agent coding harness for AI agents. Features deterministic model routing, append-only audit ledgers, cost governance, and durable handoffs. Built with Bun & TypeScript."
readmeQualityOk: true
url: "https://github.com/UmTioAii/ASTRO-Harness"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["ai", "harness", "multi-agentic-systems", "agent-harness", "ai-agents-and-tools", "bun", "cost-management", "developer-tools", "developer-tools-ai-agent", "developer-tools-ai-agents"]
stars: 5
forks: 1
openIssues: 13
closedIssues: 296
watchers: 2
contributors: 3
recentReleases: 1
createdAt: "2026-10-23T15:54:38Z"
lastCommitAt: "2026-12-03T02:37:10Z"
lastReleaseAt: "2026-11-21T00:26:04Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 58
maintainers: ["UmTioAii", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c1078f5733307e4674cca55d0a946a1ba4c8c6f23ea31d8418583648cced2340/UmTioAii/ASTRO-Harness"
discussionCount: 1
---

ASTRO is a local, terminal-first harness for AI coding agents. It is built around one question: **after the agent acts, can you say what it did, what it cost, and who allowed it?**

Every request becomes a session that plans, reads, writes, and runs code inside a declared scope. Model calls are metered in an append-only ledger. Tool calls pass an allowlist, a permission gate, and path confinement. Every decision lands in a sanitized audit log. It runs on your machine, against the providers you choose, with no hosted service, no account, and no telemetry by default.

> **Status: alpha.** Interfaces can still change. The current plan is in [`docs/alpha.5-roadmap.md`](https://github.com/UmTioAii/ASTRO-Harness/blob/HEAD/docs/alpha.5-roadmap.md). Known limitations are listed [below](#current-limitations).

## Quick start

```bash
npm install -g @umtioai/astro-harness@alpha
astro
```

The first `astro` opens the setup wizard (see [Install and first run](#install-and-first-run)). After setup, run one task and exit:

```bash
astro run "explain the retry path in src/api.ts"
```

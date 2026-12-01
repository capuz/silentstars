---
repo: "xapi-labs/xapi-cli"
name: "xapi-cli"
description: "Agent-friendly CLI for xAPI - discover and call capabilities and APIs"
readmeQualityOk: true
url: "https://github.com/xapi-labs/xapi-cli"
homepage: "https://xapi.to"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["agent", "agents", "ai", "api", "crypto", "douyin-api", "instagram-api", "kuaishou-api", "reddit-api", "tiktok-api"]
stars: 16
forks: 2
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-02-27T09:52:24Z"
lastCommitAt: "2026-12-01T09:06:16Z"
lastReleaseAt: "2026-04-10T14:30:40Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 97
undervaluedScore: 61
maintainers: ["dxiongya", "Glacier-Luo", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8649bc8526e91f4fecc4da76ce4e405da074752ee2f56eb4f6c754dbe89ade6a/xapi-labs/xapi-cli"
---

# xapi-to

Agent-friendly command-line interface for [xAPI](https://xapi.to) — discover and call capabilities and APIs from your terminal or AI agent.

## Installation

```bash
# Via npx (no install needed)
npx xapi-to --help

# Or install globally with npm
npm install -g xapi-to

# Or from source
cd xapi-cli && bun install
```

The published CLI runs on Node.js 18.17+ (the Undici 6 transport dependency minimum). Bun is only required for local source development and tests.

## Teach Your Agent the xAPI Skill

Paste into Cursor, Claude Code, or any agent that supports skills:

```bash
npx skills add xapi-labs/xapi-cli
```

This installs the bundled [`xapi` skill](https://github.com/xapi-labs/xapi-cli/blob/HEAD/skills/xapi), which teaches the agent
how to call social, search, domains/DNS, crypto, BlockPI RPC, Binance Web3, and
AI services through this CLI. Then just ask
— "what's the price of BTC" — and it takes it from there. Set up a key first;
see [Quick Start](#quick-start).

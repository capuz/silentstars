---
repo: "nirholas/kol-quest"
name: "kol-quest"
description: "KOL leaderboard and smart money wallet tracker for Solana and BSC, with an MCP server and REST API. Tracks KolScan and GMGN wallets, PnL and trades."
readmeQualityOk: true
url: "https://github.com/nirholas/kol-quest"
homepage: "https://kol.quest"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
topics: ["kol", "bsc", "claude-code-plugin", "mcp-server", "smart-money", "solana", "typescript", "wallet-tracker", "copy-trading", "crypto"]
stars: 31
forks: 6
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-04-09T04:32:22Z"
lastCommitAt: "2026-12-17T10:25:12Z"
lastReleaseAt: "2026-11-11T15:12:36Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 84
undervaluedScore: 45
maintainers: ["nirholas", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/92744a6389408b9c9b5c8818a20eb2f5e1cb532ec588bf5a148be166e9179a16/nirholas/kol-quest"
discussionCount: 0
---

# KolQuest

**KolQuest is a KOL leaderboard and smart money wallet tracker for Solana and BSC.** It collects the KolScan leaderboard and GMGN smart money wallets and serves them through a web app, a REST API and an MCP server that AI assistants can query.

Track the best traders. Monitor smart money moves in real time. Discover new tokens before they run.

**Live:** [kol.quest](https://kol.quest) · **Docs:** [docs.kol.quest](https://docs.kol.quest)

## Quick Start

The scraped KolScan leaderboard ships in the repository (`output/kolscan-leaderboard.json`), so the standalone REST API works straight after cloning. You need [Bun](https://bun.sh) for it.

```bash
git clone https://github.com/nirholas/kol-quest.git
cd kol-quest
npm install
bun api/index.ts     # REST API on http://localhost:3002
```

```bash
curl "http://localhost:3002/api/top?timeframe=7&limit=5"
curl "http://localhost:3002/api/leaderboard?timeframe=1&sort=winrate&limit=10"
```

To run the full web app (PostgreSQL required) or the MCP server for AI assistants, see [Getting Started](#getting-started) and [MCP Server](#mcp-server-ai-integration). The hosted version is at [kol.quest](https://kol.quest).

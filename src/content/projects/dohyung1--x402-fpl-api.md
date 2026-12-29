---
repo: "dohyung1/x402-fpl-api"
name: "x402-fpl-api"
description: "MCP server that turns Claude into a Fantasy Premier League analyst. 11 tools: captain picks, transfer suggestions, player comparison, hit calculator, chip strategy, differentials, fixtures, price predictions, live points, squad scout. pip install fpl-intelligence"
readmeQualityOk: true
url: "https://github.com/dohyung1/x402-fpl-api"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai-agent", "claude", "claude-desktop", "fantasy-football", "fantasy-premier-league", "fpl", "fpl-api", "mcp", "mcp-server", "model-context-protocol"]
stars: 14
forks: 2
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-03-16T06:17:28Z"
lastCommitAt: "2026-12-29T00:14:34Z"
lastReleaseAt: "2026-03-19T16:29:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 34
maintainers: ["dohyung1", "alanpallath"]
openGraphImageUrl: "https://opengraph.githubassets.com/c08053c531a3260306c29ca5631a4d8118c0ae4c00785813e2b01122813adde3/dohyung1/x402-fpl-api"
---

# FPL Intelligence — MCP Server

Turn Claude into your FPL analyst. Captain picks, transfer advice, rival scouting, chip timing, league predictions — powered by real-time FPL data.

## Quick Start

### Step 1 — Install

Requires [Python 3.12+](https://www.python.org/downloads/).

```bash
pip install fpl-intelligence
```

### Step 2 — Connect to Claude Desktop

```bash
fpl-intelligence --setup
```

### Step 3 — Restart Claude Desktop

Quit (**Cmd+Q** on macOS) and reopen. Look for `fpl` under the MCP servers icon (hammer icon).

### Step 4 — Ask Claude anything about FPL

> "Analyze my FPL team **YOUR_TEAM_ID** — who should I captain, who should I transfer in, and when should I use my chips?"

That's it. The server uses your last published squad. It estimates free transfers from public history and cannot see changes made since the deadline.

### Where's my team ID?

Go to [fantasy.premierleague.com](https://fantasy.premierleague.com) → click **Points** → grab the number from the URL:

```
https://fantasy.premierleague.com/entry/YOUR_TEAM_ID/event/30
```

Your league ID is in the mini-league URL:

```
https://fantasy.premierleague.com/leagues/YOUR_LEAGUE_ID/standings/c
```

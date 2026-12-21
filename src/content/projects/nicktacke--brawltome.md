---
repo: "NickTacke/brawltome"
name: "brawltome"
description: "Brawlhalla player tracking: stats, rankings, clans, rating history and live opponent insights"
readmeQualityOk: true
url: "https://github.com/NickTacke/brawltome"
homepage: "https://brawltome.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [89]
topics: ["2d-platformer", "brawlhalla", "statistics", "bun", "discord-bot", "hono", "monorepo", "nextjs", "postgresql", "tauri"]
stars: 11
forks: 1
openIssues: 28
closedIssues: 142
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2025-12-05T21:49:10Z"
lastCommitAt: "2026-12-21T11:01:18Z"
lastReleaseAt: "2026-11-23T21:45:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 95
undervaluedScore: 79
maintainers: ["NickTacke"]
openGraphImageUrl: "https://opengraph.githubassets.com/f7ef18fa94da7ec4ab4c1dcae6cddaf78ae49537d696f8f4df393f01a5c8b2c3/NickTacke/brawltome"
---

Brawlhalla player tracking for stats, rankings, clans, rating history, and live opponent insights.

## Features

- **Player profiles:** ranked stats, legends, weapons, and rating history
- **Leaderboards:** 1v1, 2v2, Solo 2v2, and 3v3 with region filters and pagination
- **Queue:** recent ranked activity inferred from leaderboard scan deltas
- **Clans and discovery:** clan pages and searchable player aliases and former names
- **Discord bot:** slash commands for player, clan, and service information
- **Desktop overlay:** live Windows opponent detection and player insights
- **Durable refresh operations:** PostgreSQL-backed refresh, ranking, discovery, and projection work
- **Replay analysis preview:** backend replay processing coordinated through the replay bridge

## Architecture

```mermaid
flowchart LR
  Site[Site / TanStack Start] -->|HTTP| API[Hono + oRPC API]
  Desktop[Windows desktop overlay] -->|HTTP| API
  Discord[Discord bot] -->|HTTP| API
  Bridge[Replay bridge] <-->|claims and results| API
  API <--> PG[(PostgreSQL)]
  Worker[Operations worker] <--> PG
  PG -. LISTEN / NOTIFY .-> Worker
  Worker --> BH[Brawlhalla API]
  Bridge <--> Processor[Replay processor]
```

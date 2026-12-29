---
repo: "hamr0/beeperbox"
name: "beeperbox"
description: "One MCP endpoint to 50+ messengers (WhatsApp, iMessage, Signal, Telegram, Slack) for your agent."
readmeQualityOk: true
url: "https://github.com/hamr0/beeperbox"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [84]
topics: ["beeper", "imessage", "signal", "telegram", "whatsapp", "mcp", "messenger", "ai-agents"]
stars: 39
forks: 3
openIssues: 3
closedIssues: 19
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-04-13T09:07:12Z"
lastCommitAt: "2026-12-29T05:37:03Z"
lastReleaseAt: "2026-10-01T09:42:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 46
maintainers: ["hamr0"]
openGraphImageUrl: "https://opengraph.githubassets.com/f65b6ae6783e6917c0c7994d571cfed9e2d22384bcfc65c8878ea21ccda3f279/hamr0/beeperbox"
---

```
                ╭──────────────────────────────────╮
                │  ╔╗ ╔═╗╔═╗╔═╗╔═╗╦═╗╔╗ ╔═╗ ╦ ╦    │
                │  ╠╩╗╠╣ ╠╣ ╠═╝╠╣ ╠╦╝╠╩╗║ ║ ╚╦╝    │
                │  ╚═╝╚═╝╚═╝╩  ╚═╝╩╚═╚═╝╚═╝ ╩ ╩    │
                │   one agent ──→ 50+ messengers   │
                ╰──────────────────────────────────╯
```

**Plug your AI agent into 50+ messengers through a single MCP endpoint — in Docker, or as a one-line `npx`.**

WhatsApp, iMessage, Signal, Telegram, Discord, Slack, Messenger, Instagram, LinkedIn, Google Messages, Matrix — everything [Beeper](https://www.beeper.com/) bridges, reachable from one HTTP or MCP endpoint instead of 50 per-platform SDKs, OAuth dances, and rate-limit quirks. If you only need Telegram, this is overkill — use [openclaw](https://github.com/openclaw/openclaw) or any BotFather library. If you need reach across many networks from one agent, keep reading.

## Two ways to run

Both modes run the [same single file](https://github.com/hamr0/beeperbox/blob/HEAD/mcp/server.js), so they have the same 12 tools and the same `serverInfo.version`. Pick by where Beeper lives:

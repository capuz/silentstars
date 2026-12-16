---
repo: "AFK-surf/monoid"
name: "monoid"
description: "Coding agents for team conversations, running on machines you control"
readmeQualityOk: true
url: "https://github.com/AFK-surf/monoid"
homepage: "https://monoid.build"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [78]
topics: ["claude-code", "codex", "coding-agents", "iroh", "slack"]
stars: 94
forks: 28
openIssues: 41
closedIssues: 100
watchers: 0
contributors: 39
recentReleases: 10
createdAt: "2026-09-28T04:44:07Z"
lastCommitAt: "2026-12-16T08:48:29Z"
lastReleaseAt: "2026-12-12T01:05:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 40
maintainers: ["CommaBot", "CatsJuice", "AfireHong"]
openGraphImageUrl: "https://opengraph.githubassets.com/68a6bd8d1f894a13ba6f2ddc74145ad4e1e3d84f93204ce3d38c978f6d9e3f3a/AFK-surf/monoid"
---

**monoid joins the coding agents on all your computers into one.** Every computer you add runs a local **station**. The agents signed in on every station (Claude Code, Codex, Cursor, and [eight more](#agents-and-providers)) share one account pool. Your team works with them in Slack, Feishu (Lark), [Comma](https://comma.surf), or monoid's own chats on any device. Chats, files, and jobs stay on your stations, and clients reach them peer to peer.

## What you get

- **One account pool across every station.** Accounts signed in on every station in a workspace act as one pool. New chats pick a working account with the chosen model that resets soonest and has the most quota left. Per-account concurrency limits queue overflow, and accounts can fall back to API keys or Vertex AI. When a chat moves to another account, the agent reads its history back.
- **One team, wherever you already talk.** Mention the bot in a Slack thread or a Feishu (Lark) group, bring a station's agents into a Comma Task, or start a chat in the app. Everyone in the workspace shares the same chats, stations, jobs, team skills, presets, and `MEMORY.md`.

---
repo: "AFK-surf/monoid"
name: "monoid"
description: "Coding agents for team conversations, running on machines you control"
readmeQualityOk: true
url: "https://github.com/AFK-surf/monoid"
homepage: "https://monoid.build"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [80]
topics: ["claude-code", "codex", "coding-agents", "iroh", "slack"]
stars: 88
forks: 25
openIssues: 30
closedIssues: 74
watchers: 0
contributors: 36
recentReleases: 8
createdAt: "2026-09-28T04:44:07Z"
lastCommitAt: "2026-12-10T18:33:52Z"
lastReleaseAt: "2026-12-10T16:22:54Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 40
maintainers: ["CommaBot", "suica", "Travor278"]
openGraphImageUrl: "https://opengraph.githubassets.com/70d1ce1ec2b5e01583ca30d8b5ed34a2b9d77c1488ceac7e4810c57d4e3b0748/AFK-surf/monoid"
---

**monoid joins the coding agents on all your computers into one.** Every computer you add runs a local **station**. The agents signed in on every station (Claude Code, Codex, Cursor, and [eight more](#agents-and-providers)) share one account pool. Your team works with them in Slack, Feishu (Lark), [Comma](https://comma.surf), or monoid's own chats on any device. Chats, files, and jobs stay on your stations, and clients reach them peer to peer.

## What you get

- **One account pool across every station.** Accounts signed in on every station in a workspace act as one pool. New chats pick a working account with the chosen model that resets soonest and has the most quota left. Per-account concurrency limits queue overflow, and accounts can fall back to API keys or Vertex AI. When a chat moves to another account, the agent reads its history back.
- **One team, wherever you already talk.** Mention the bot in a Slack thread or a Feishu (Lark) group, bring a station's agents into a Comma Task, or start a chat in the app. Everyone in the workspace shares the same chats, stations, jobs, team skills, presets, and `MEMORY.md`.

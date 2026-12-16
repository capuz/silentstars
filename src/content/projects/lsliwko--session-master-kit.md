---
repo: "lsliwko/session-master-kit"
name: "session-master-kit"
description: "Zero-dependency orchestrator for multi-agent coding (Claude Code, Gemini, Codex, Cursor, Copilot, Ollama). Features master-session locks, agent registries, task/question ledgers, local code/doc search indices, and tracks token/cost telemetry (via dashboard). Enforces project rules via lifecycle hooks. MacOS, Linux, and Windows. Python 3.8."
readmeQualityOk: true
url: "https://github.com/lsliwko/session-master-kit"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["ai-agents", "claude-code", "developer-tools", "multi-agent", "orchestration", "python", "token-usage", "gemini", "gpt", "report"]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-03T17:17:34Z"
lastCommitAt: "2026-12-16T16:42:02Z"
lastReleaseAt: "2026-12-10T19:47:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 48
maintainers: ["lsliwko"]
openGraphImageUrl: "https://opengraph.githubassets.com/293408b73f80644cc64c3d82c4cab9cb58b6e30d3813db365f2edfde59843c5f/lsliwko/session-master-kit"
---

**Version 11.5.0** · [Quick start](#quick-start) · [Dashboard](#dashboard) · [Manual](https://github.com/lsliwko/session-master-kit/blob/HEAD/INSTRUCTIONS.md) · [Plugins](https://github.com/lsliwko/session-master-kit/blob/HEAD/PLUGINS.md) · [Changelog](https://github.com/lsliwko/session-master-kit/blob/HEAD/CHANGELOG.md)

Run several AI coding sessions on one project without losing track of them. **Mixed providers are supported:** Claude Code,
Codex, Gemini, GitHub Copilot and others can work on the same project at the same time, and the kit takes care of the
communication between them through a shared inbox. One session is the **master**: it plans, writes briefs and reviews results.
Sub-agents do the work. Tasks, questions, messages and token use are kept in plain files next to your code, so the next
session, from any supported provider, continues where the last one stopped.

## What you get

### 👑 One master
The newest session claims the lock. Older sessions finish their work and report through a durable inbox.

### 📋 Tasks and questions
Numbered `T<n>` and `Q<n>` items in an append-only ledger, with Markdown views, history and progress.

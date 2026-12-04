---
repo: "EternalNight996/memory-eternal"
name: "memory-eternal"
description: "🧠 Give AI a trustworthy second brain: local SQLite · review before storing · tamper-evident audit · memory ledger. 🕷 Spider-Man skin · 🔍 Self-built set R@5 99.1% / LongMemEval-S 97.2% · 🧩 One library connects DSH / Claude Code / Codex / Cursor / any MCP · ⭐ MIT open source · 🚀 Zero-dependency, works out of the box"
originalDescription: "🧠 给 AI 一个可信的第二大脑：本地 SQLite · 先审核再入库 · 不可篡改审计 · 记忆账本。🕷 蜘蛛侠皮肤 · 🔍 自建集 R@5 99.1% / LongMemEval-S 97.2% · 🧩 一个库接入 DSH / Claude Code / Codex / Cursor / 任意 MCP · ⭐ MIT 开源 · 🚀 零依赖开箱即用"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/EternalNight996/memory-eternal"
homepage: "https://eternalnight996.github.io/memory-eternal/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [82]
topics: ["deepseek-harness", "dsh", "dsh-plugin", "knowledge-graph", "memory", "ai-memory", "sqlite", "long-term-memory", "mcp", "agent-memory"]
stars: 239
forks: 29
openIssues: 11
closedIssues: 51
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-08-31T02:30:26Z"
lastCommitAt: "2026-12-04T04:39:56Z"
lastReleaseAt: "2026-12-03T00:42:59Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 96
undervaluedScore: 33
maintainers: ["EternalNight996"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1351908966/6ba6154a-44f7-4ce1-b09b-7cf2fb743b87"
fundingLinks: ["CUSTOM:https://github.com/EternalNight996/memory-eternal/blob/main/SPONSOR.md", "CUSTOM:https://raw.githubusercontent.com/EternalNight996/memory-eternal/main/assets/support/wechat-pay.jpg", "CUSTOM:https://raw.githubusercontent.com/EternalNight996/memory-eternal/main/assets/support/wechat-reward.jpg"]
discussionCount: 1
---

# 🧠 memory-eternal —— Give AI a trustworthy second brain

[English](https://github.com/EternalNight996/memory-eternal/blob/HEAD/README.en.md) · **Simplified Chinese (default)**

Local SQLite knowledge base with a human review gate. One library serves DSH, Claude Code, Codex, Cursor, and any MCP client.
Writes are queued first and only enter the library after a human approves. Reads use FTS5 + vector recall, which saves tokens and can be verified.

> **v0.58.0 (stable release):** The minimal-version cards support "**Load more**" (server-side offset pagination, so libraries with 10,000+ cards can be browsed to the end instead of only the first 150 visible). Off-screen cards skip layout painting via `content-visibility`. After appending up to 600 cards, users are guided to use filters.
> The previous version, 0.57.0, shipped with **two interfaces** (Classic / Minimal, switchable in the top bar without refreshing or losing state), **split views**, cards with **two-line sources**, and host embedding parameters. The minimal version is a separate chunk, so the Classic version's first screen adds only **1.7 KB**.

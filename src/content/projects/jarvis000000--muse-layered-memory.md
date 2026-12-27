---
repo: "jarvis000000/muse-layered-memory"
name: "muse-layered-memory"
description: "Generic layered memory system for Muse personal agents: index-only MEMORY.md, side-chat no-memory guards, memory management space · Muse 通用分层记忆方案：纯索引 MEMORY.md、旁聊默认不记忆守卫、记忆管理空间"
readmeQualityOk: true
url: "https://github.com/jarvis000000/muse-layered-memory"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [60, 36]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-25T04:17:35Z"
lastCommitAt: "2026-12-27T15:39:53Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 40
maintainers: ["jarvis000000"]
openGraphImageUrl: "https://opengraph.githubassets.com/baecfae320941dbe8459dab9f1cd4df6949ce72f81694d56dd8d7ea39085176d/jarvis000000/muse-layered-memory"
---

# Muse Layered Memory · Muse 通用分层记忆方案

**English** | [中文](#中文介绍) · [中文完整指南](https://github.com/jarvis000000/muse-layered-memory/blob/HEAD/GUIDE.zh-CN.md) · [English guide](https://github.com/jarvis000000/muse-layered-memory/blob/HEAD/GUIDE.en.md)

> **One line:** a layered memory system for [Muse](https://muse.ai) personal agents — a tiny routing index always injected, detail loaded on demand, script-only guards that cost zero AI when clean, and a management space that mirrors the real files.

Designed, built and battle-tested in a real daily-use environment, then generalized (no personal business structure) so any user's Muse can deploy it. Nothing in this repo self-installs; deployment is a guided, verified procedure (see [Quick start](#quick-start)).

## Why

A personal agent's memory rots in two directions: everything dumped into one giant injected file (burning context every turn, contradicting itself), or details scattered so the agent guesses instead of reading. This scheme fixes both with one idea: **layered memory** — the more permanent, the smaller and higher; the more detailed, the lower and loaded on demand. Three principles run through everything:

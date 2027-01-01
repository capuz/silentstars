---
repo: "zou172866/Antigravity-agy-cmd"
name: "Antigravity-agy-cmd"
description: "Google Antigravity Desktop/IDE plugin: task-based command and multi-agent routing, auto Boost for approved plans and hard debugging, read-only stuck recovery, anti-bypass plan guard, Stop-hook auto-retry, and right-hand panel"
originalDescription: "Google Antigravity Desktop/IDE plugin: task-based command and multi-agent routing, auto Boost for approved plans and hard debugging, read-only stuck recovery, anti-bypass plan guard, Stop-hook auto-retry, and right-hand panel | Google Antigravity 桌面端/IDE 插件：按任务自动路由内置指令与多智能体，对已批准计划与疑难排查自动派工 Boost 、卡壳时换视角只读排查，只读模式防绕过审批，Stop 钩子测试未过自动续跑，右侧控制面板"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zou172866/Antigravity-agy-cmd"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [78]
topics: ["ai-agent", "ai-coding", "antigravity", "antigravity-plugin", "auto-retry", "auto-router", "developer-tools", "google-antigravity", "sidecar", "slash-commands"]
stars: 105
forks: 3
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-19T07:04:37Z"
lastCommitAt: "2027-01-01T11:43:32Z"
lastReleaseAt: "2027-01-01T11:43:30Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 37
maintainers: ["zou172866", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c7376ddff76af21f279c33b5c62ae1b89bd6bd10dfd4f5761b4f1122a67a735d/zou172866/Antigravity-agy-cmd"
---

[Simplified Chinese](https://github.com/zou172866/Antigravity-agy-cmd/blob/HEAD/README.zh-CN.md) · **English**

# agy-cmd

**Minimalist engineering-rule & auto-router plugin for Google Antigravity Desktop / IDE (v5 · pure Node.js 20+)**

[Quick Install](#quick-install) · [7 Core Switches](#7-core-switches) · [How to Update](#how-to-update) · [CLI Management](#cli-management)

---

## Highlights in v5.0.0

- **Pure Node.js 20+ single source**: drops Go dual-runtime builds and 6-platform archives in favor of one universal package (`agy-cmd-node-v5.0.6.zip`).
- **Single `SessionStart` hook**: zero per-tool or per-turn hot-path hooks, zero session state machines or transcript scans, zero token overhead when all switches are off.
- **7 opt-in engineering switches**: all default-off, toggled live in the right-hand Sidecar panel (`sidecar://agy-cmd/panel/`) and active on the next main session.
- **Mandatory Ed25519 + SHA-256 verified self-update**: both manual and scheduled background same-major updates enforce manifest signature and archive digest verification with atomic rollback.

---

## Quick Install

Requires **Node.js 20+**. Restart Antigravity after installation.

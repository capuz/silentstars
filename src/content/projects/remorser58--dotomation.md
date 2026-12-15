---
repo: "remorser58/dotomation"
name: "dotomation"
description: "Python toolkit for coordinating Dots agents: two operating modes, direct mail, role prompts, progress records, checkpointed loops, and a reverse MCP bridge for local-to-agent steering. 닷동화·닷쫀쿠: Dots agent collaboration. Supports coordination and progress management for Dots agents."
originalDescription: "Python toolkit for coordinating Dots agents: two operating modes, direct mail, role prompts, progress records, checkpointed loops, and a reverse MCP bridge for local-to-agent steering. 닷동화·닷쫀쿠: Dots 에이전트 협업. Dotsエージェントの連携と進捗管理を支援します。"
descriptionLang: "ko"
readmeQualityOk: true
url: "https://github.com/remorser58/dotomation"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agent-orchestration", "ai-agents", "mcp", "multi-agent", "observability", "python", "task-management", "workflow-automation", "dots", "dotomation"]
stars: 53
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-21T17:36:25Z"
lastCommitAt: "2026-12-14T08:02:36Z"
lastReleaseAt: "2026-12-04T05:08:11Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 37
maintainers: ["remorser58", "ezbitbot-boop"]
openGraphImageUrl: "https://opengraph.githubassets.com/668ed036c659e819de774dc44ff2cea4ceffb4053d6c9886f2f176c524284c6f/remorser58/dotomation"
---

# Dotomation (닷동화) · `v1.7`

[English](https://github.com/remorser58/dotomation/blob/HEAD/docs/i18n/README.en.md) | [Japanese](https://github.com/remorser58/dotomation/blob/HEAD/docs/i18n/README.ja.md) | [Korean](https://github.com/remorser58/dotomation/blob/HEAD/docs/i18n/README.ko.md) | [Simplified Chinese](https://github.com/remorser58/dotomation/blob/HEAD/docs/i18n/README.zh-CN.md)

Dotomation (닷동화, also called 닷쫀쿠) is a Python toolkit for coordinating Dots agents through direct mail, progress records, role prompts, checkpointed work loops, and an optional reverse MCP bridge. Choose `dots-only` or `sub-dots` using the mode guides below.

Dotomation is a kit that, depending on the user's purpose, sets up one of **two operating modes**, and **enforces** the **SUPER/Superstack workflow** from `dbc-hbin/omp-superkit@93982d9f` and the **role-specific GPT-6.3 Astra v2 subagent prompts** **at the level of code, hooks, connector instructions, and VM watchdog**. Run `python3 tools/dots.py init` or review the mode guides below, then choose **1 (`dots-only`)** or **2 (`sub-dots`)**.

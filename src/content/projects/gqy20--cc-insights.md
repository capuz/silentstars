---
repo: "gqy20/cc-insights"
name: "cc-insights"
description: "cc-insights — CLI that diagnoses how you use Claude Code and Codex from local session data: token spend, tool calls, failures and session lifecycle become evidence-backed findings and recommendations, with an optional local web dashboard · Claude Code usage data analysis tool"
originalDescription: "cc-insights — CLI that diagnoses how you use Claude Code and Codex from local session data: token spend, tool calls, failures and session lifecycle become evidence-backed findings and recommendations, with an optional local web dashboard · Claude Code 使用数据分析工具"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/gqy20/cc-insights"
homepage: "https://home.gqy20.top/projects/cc-insights/"
language: "Go"
languages: ["Go"]
languagePcts: [89]
topics: ["analytics", "claude-code", "cli", "codex", "coding-agent", "dashboard", "developer-tools", "go", "golang", "token-usage"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-01-08T11:28:18Z"
lastCommitAt: "2026-12-29T13:41:47Z"
lastReleaseAt: "2026-07-04T14:22:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 68
maintainers: ["gqy20", "hendyzone"]
openGraphImageUrl: "https://opengraph.githubassets.com/75d835b4a6f8fef7fef7e2b88969070a6aadda92add1d233319179830684c60d/gqy20/cc-insights"
---

cc-insights is a diagnostic CLI for code agent usage. By default it reads local Claude Code data, and through providers it can also read local logs from agents such as Codex, OpenCode, pi, ZCode, Qoder, and DeepSeek Harness. It organizes historical data, project sessions, tool calls, failure samples, token consumption, and session lifecycle into **explainable evidence, diagnostic conclusions, and directions for improvement**. It outputs a readable summary by default, and also provides a local Web Dashboard with time range filtering, cache pre-aggregation, concurrent parsing, and cross-channel command failure rate comparison.

## Table of Contents

- [Why cc-insights](#为什么用-cc-insights)
- [Quick Start](#快速开始)
- [Command Reference](#命令速查)
- [Working with AI](#与-ai-协作)
- [Configuration and Rules](#配置与规则)
- [Dashboard](#dashboard)
- [Development](#开发)
- [Troubleshooting](#故障排查)
- [Documentation](#文档)

## Why cc-insights

The goal of cc-insights is not to show "how many tokens were used and how many commands were run," but to answer **why code agents get slow, expensive, or fail frequently**, and **where to optimize next**.

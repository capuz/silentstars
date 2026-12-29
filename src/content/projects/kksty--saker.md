---
repo: "kksty/saker"
name: "saker"
description: "Saker is a multi-agent penetration testing system for authorized security testing, with intent scheduling, a persistent ledger, evidence and reproduction, a real-time attack surface graph, and human supervision and collaboration."
originalDescription: "Saker — 面向授权安全测试的多 Agent 渗透测试系统：意图调度、持久账本、证据与复现、实时攻击面图谱、人工监督与协作。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/kksty/saker"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [63, 30]
topics: ["ai-agents", "cybersecurity", "llm", "offensive-security", "red-team", "security-tools", "attack-surface", "golang", "multi-agent", "penetration-testing"]
stars: 10
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-13T11:27:05Z"
lastCommitAt: "2026-12-29T15:43:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 45
maintainers: ["kksty"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c7bae1ae4f8f57a9fcce79071122e7c545bb19362d01a42a9adefad9bcfce00/kksty/saker"
---

# Saker

**A general-purpose multi-agent platform for authorized penetration testing and security assessment**

The commander and executors work in parallel around the same task document. The ledger keeps test evidence, versions, and the basis for decisions, so test results can be reviewed and conclusions can be traced back to their original sources.

[Quick Start](#快速开始) · [Design Philosophy](#设计理念) · [How It Works](#工作方式) · [Core Workflow](#核心流程) · [How to Verify Judgments](#如何核对判断) · [Interface Overview](#界面一览) · [Further Reading](#深入阅读)

Go 1.26+ · React · SQLite · AGPL-3.0

> **0.x versions are still under active development.** Interfaces and ledger formats may change. Before upgrading, back up `data/` and review the [Data and Verification Boundaries](https://github.com/kksty/saker/blob/HEAD/docs/01-architecture.md#9-数据与验证边界).

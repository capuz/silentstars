---
repo: "kksty/saker"
name: "saker"
description: "Saker: a multi-agent penetration testing system for authorized security testing, with intent scheduling, a persistent ledger, evidence and reproduction, a real-time attack surface graph, and human supervision and collaboration."
originalDescription: "Saker — 面向授权安全测试的多 Agent 渗透测试系统：意图调度、持久账本、证据与复现、实时攻击面图谱、人工监督与协作。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/kksty/saker"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [65, 30]
topics: ["ai-agents", "cybersecurity", "llm", "offensive-security", "red-team", "security-tools", "attack-surface", "golang", "multi-agent", "penetration-testing"]
stars: 7
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-13T11:27:05Z"
lastCommitAt: "2026-12-10T15:54:48Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 79
undervaluedScore: 49
maintainers: ["kksty"]
openGraphImageUrl: "https://opengraph.githubassets.com/3d571a14fb33799ab002c7da4ff917d30fccd86702b0c97a9e20ccf67d820b4b/kksty/saker"
---

# Saker

**An autonomous multi-agent penetration testing platform driven by an evidence ledger**

State the starting point, the end goal, and the authorization red lines. The commander and multiple executors then advance autonomously on site;<br/>
every conclusion is traceable back to its original evidence, with session handoff, browser takeover, tool approval, and report delivery supported throughout.

Go 1.26+ · React · SQLite · AGPL-3.0

[Why Saker](#为什么用-saker) · [How it works](#工作方式) · [Interface overview](#界面一览) · [Quick start](#快速开始) · [Architecture and capabilities](#架构与能力) · [Further reading](#深入阅读)

> **0.x phase notice**: The project is still in its active 0.x evolution phase, so interfaces and ledger formats may change. Before upgrading, back up `data/` and review the [compatibility and validation boundaries](https://github.com/kksty/saker/blob/HEAD/docs/01-architecture.md#9-兼容与验证边界).

---

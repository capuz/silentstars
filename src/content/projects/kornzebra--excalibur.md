---
repo: "KornZebra/Excalibur"
name: "Excalibur"
description: "AI-native CTF autonomous solving agent platform (ReAct · Multi-agent · State ledger · HITL review)"
originalDescription: "AI 原生 CTF 自主解题智能体平台（ReAct · 多代理 · 状态账本 · HITL 审查）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/KornZebra/Excalibur"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [66, 25]
topics: ["ai-agent", "ctf", "fastapi", "llm", "pentest", "python", "react-agent", "security-tools"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-10-23T06:28:56Z"
lastCommitAt: "2026-12-29T00:16:04Z"
lastReleaseAt: "2026-12-29T00:11:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 28
maintainers: ["KornZebra"]
openGraphImageUrl: "https://opengraph.githubassets.com/d87e543d97459b90d7916fa06558921d0f821e186379d2eb877913a62d679e83/KornZebra/Excalibur"
---

# Sword in the Lake · Excalibur

**An AI-native CTF autonomous solving agent platform**

Problem analysis, reconnaissance, analysis, exploitation, flag extraction, and post-mortem review, all closed into a fully automated loop.

*Through countless long nights, the knight swings his sword toward dawn. The edge that rose from the depths of the lake promised the sword-bearer the authority of daybreak.*

---

## 📖 Project Overview

**Excalibur (湖中剑)** is a CTF autonomous solving agent platform built with Python. Given a challenge description and attachments, the agent autonomously completes a closed loop of **problem analysis → reconnaissance → analysis → exploitation attempts → Flag extraction → solution report**.

It is not a shell that just 'wraps a model in tool calls.' It is a **control system** built around an LLM: an external scheduling loop, a state ledger, rendered context, a two-stage wrap-up, multi-mode human review, and a full-chain event stream. This lets the model focus on what it does best: understanding state and deciding the next step.

---

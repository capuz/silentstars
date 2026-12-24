---
repo: "EasyRoc/cross-agent"
name: "cross-agent"
description: "Multi-agent product analysis system — based on the LangGraph Supervisor pattern, collects data from Xiaohongshu, Douyin, Taobao, Amazon, Dewu and other platforms, performs 12-dimension analysis, and generates structured reports (Markdown/PDF)."
originalDescription: "多 Agent 商品分析系统 — 基于 LangGraph Supervisor 模式，从小红书、抖音、淘宝、亚马逊、得物等多平台采集数据，进行 12 维度分析，生成结构化报告（Markdown/PDF）。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/EasyRoc/cross-agent"
homepage: "https://github.com/EasyRoc/cross-agent"
language: "Python"
languages: ["Python"]
languagePcts: [77]
stars: 16
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-07T23:29:55Z"
lastCommitAt: "2026-12-24T12:35:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 75
undervaluedScore: 44
maintainers: ["EasyRoc"]
openGraphImageUrl: "https://opengraph.githubassets.com/e5649b552d5dd5cb87a309311d12eec5286a3b96fb4860bd2fce0ca64f228bdd/EasyRoc/cross-agent"
---

# 🧠 Product Analysis Agent

> **Multi-agent product analysis system** — Based on the LangGraph Supervisor pattern, collects data from Xiaohongshu, Douyin, Taobao, Amazon, Dewu and other platforms, performs 12-dimension analysis, and generates structured reports (Markdown/PDF).

---

## Core Capabilities

| Capability | Description |
|------|------|
| **Intent recognition** | LLM automatically distinguishes "product analysis requests" from "general conversation" |
| **Multi-source data collection** | RAG (Milvus hybrid retrieval) + Tavily web search + LLM fallback generation |
| **12-dimension analysis** | Viral products / color scheme / price band / category / material / style / audience / purchase motivation / pain points / usage scenarios / purchase path / lifecycle |
| **Parallel analysis** | 12 dimensions are called in parallel via `asyncio.gather`, completing in seconds |
| **Report generation** | Fixed-template Markdown report, supports PDF export and ZIP packaging (md + statistical charts + product photos) |
| **Human-in-the-Loop** | Generate overview → user confirms/gives feedback → iterative improvement → output final version |

---
repo: "Xqqqskye/legal-rag-experiment-platform"
name: "legal-rag-experiment-platform"
description: "Graph-Guided Multi-Turn Legal Agent: a multi-turn dialogue follow-up and element-completion system driven by a four-layer legal knowledge graph. It integrates general-part/specific-part intent-gated routing, pre-retrieval multi-version date hard filtering (wrong-date leakage 81.2%→0%), an independent Agent Runtime (KV-Cache cost reduction 56.6% / HITL / MCP 2.0 / Python sandbox / parallel Subagents), and an enterprise multimodal RBAC private knowledge base."
originalDescription: "Graph-Guided Multi-Turn Legal Agent：基于四层法律知识图谱驱动的多轮对话追问与要件补全系统，集成总则/分则意图门控路由、检索前多版本日期硬过滤（错期泄露 81.2%→0%）、独立 Agent Runtime（KV-Cache 降本 56.6% / HITL / MCP 2.0 / Python 沙箱 / 并行 Subagent）与企业多模态 RBAC 私域知识库。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Xqqqskye/legal-rag-experiment-platform"
language: "Python"
languages: ["Python"]
languagePcts: [79]
topics: ["enterprise-rag", "fastapi", "graphrag", "legal-rag", "multimodal-rag", "qwen", "rbac", "temporal-knowledge-graph", "ai-agent", "knowledge-graph"]
stars: 78
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-18T07:30:52Z"
lastCommitAt: "2026-12-28T14:30:25Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 73
undervaluedScore: 25
maintainers: ["Xqqqskye"]
openGraphImageUrl: "https://opengraph.githubassets.com/25bfe9602ae735c0bbebf3ba9dcf4b80690f80929e230a0496875be2f906f163/Xqqqskye/legal-rag-experiment-platform"
---

# Graph-Guided Multi-Turn Legal Agent

**A production-grade Agent runtime platform for multi-turn dialogue follow-up, element completion, and graph-driven reasoning built on a layered legal graph**

Real legal consultations are rarely a single question and answer. In the first turn, the party usually throws out scattered colloquial narratives that lack amounts, the time of the offense, and decisive facts such as principal/accessory roles, restitution, or resistance. They then keep asking follow-ups for 3–5 turns around sentencing, exemption from liability, co-offenders, or the transition between old and new laws. If the system runs single-turn vector retrieval directly on incomplete colloquial text, it either fails to recall abstract statutes or draws conclusions carelessly when information is missing. In later turns, it also loses earlier context because of referential ellipsis and topic switching.

This project builds an end-to-end closed loop around **“graph-driven multi-turn dialogue follow-up + production-grade Agent runtime”**:

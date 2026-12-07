---
repo: "wqswing/OpenCoordex"
name: "OpenCoordex"
description: "OpenCoordex is a production-grade Rust platform for enterprise multi-agent orchestration, combining multimodal input, ReAct reasoning, DAG/SOP automation, semantic cache, vector memory, and circuit-breaker governance."
readmeQualityOk: true
url: "https://github.com/wqswing/OpenCoordex"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
topics: ["agent-framework", "ai-agents", "ai-gateway", "governance", "high-performance", "llm", "mcp", "orchestration", "production-ready", "rust"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-01-17T19:15:43Z"
lastCommitAt: "2026-12-07T10:31:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 57
undervaluedScore: 44
maintainers: ["Anotonia"]
openGraphImageUrl: "https://opengraph.githubassets.com/b242326627cb35ed67c7060bdaa059eec22475f97e5d7bd7c3cd64082ef529b1/wqswing/OpenCoordex"
---

# OpenCoordex: Enterprise Open Multi-Agent Platform

OpenCoordex is a single-binary, audit-first multi-agent platform built in Rust. Its thesis is **auditable execution**: every model and tool call is hash-chained (SHA-256), sealed, and exportable for offline verification — instead of asking enterprises to trust another black-box agent framework. It supports multi-modal inputs, autonomous reasoning (ReAct), workflow automation (DAG/SOP), gateway-mediated LLM access, and an evaluation harness with async scheduling.

> **Release discipline**: `main` only receives merges from version branches after the full gate passes. See `docs/gate-policy.md`.

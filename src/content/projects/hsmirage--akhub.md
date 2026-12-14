---
repo: "HsMirage/Akhub"
name: "Akhub"
description: "Akhub — AI protocol gateway and in-group load balancing: Chat Completions / Responses / Messages interconversion, strict priority scheduling, and failover"
originalDescription: "Akhub —— AI 协议网关与组内负载均衡：Chat Completions / Responses / Messages 互转、严格优先级调度与失败切换"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/HsMirage/Akhub"
language: "Rust"
languages: ["Rust"]
languagePcts: [83]
topics: ["ai-gateway", "anthropic", "api-gateway", "llm-gateway", "load-balancer", "openai", "rust"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-06T07:38:03Z"
lastCommitAt: "2026-12-14T09:40:58Z"
lastReleaseAt: "2026-09-21T19:07:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 53
maintainers: ["HsMirage"]
openGraphImageUrl: "https://opengraph.githubassets.com/d7903f31aac5038fe0b4f77c943b00f6be7a84cf8a2efccb006d6ff78b48c199/HsMirage/Akhub"
---

# Akhub

**A simple, reliable, high-performance AI protocol gateway and in-group load balancing tool.**

Connect Claude Code, Codex CLI, and any OpenAI-compatible client to Akhub, and it distributes requests across multiple upstream accounts: **same-protocol traffic is passed through unchanged, cross-protocol traffic is converted automatically, traffic within a group is split by strict priority and real-time scoring, and on failure it switches to another account without needlessly wasting requests**.

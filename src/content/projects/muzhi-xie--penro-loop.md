---
repo: "muzhi-xie/penro-loop"
name: "penro-loop"
description: "Penro Loop: The Endless Ascent Inside a Finite Context Window — cache-economic context self-management for LLM agents"
readmeQualityOk: true
url: "https://github.com/muzhi-xie/penro-loop"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["coding-agent", "context-management", "kv-cache", "llm-agents", "pi-package", "typescript"]
stars: 22
forks: 4
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 3
createdAt: "2026-12-13T18:31:05Z"
lastCommitAt: "2026-12-22T20:23:07Z"
lastReleaseAt: "2026-12-22T19:37:14Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 32
maintainers: ["muzhi-xie", "gfgghgftgffg", "xuxianghong12"]
openGraphImageUrl: "https://opengraph.githubassets.com/c06d10cca9af11eea825682a6a0d91a94d04690874f45c1d97ed231948fae09f/muzhi-xie/penro-loop"
---

# Penro Loop

Penro Loop keeps long agent sessions within a finite context window. It estimates when summarizing old work will pay off, keeps the current request visible, and stores original messages and large tool outputs on disk for later recovery. Your host keeps its ordered message list and controls model calls.

The controller accounts for providers’ tiered KV-cache pricing and prefix-invalidation economics. Reusing a cached prefix can cost less than processing fresh input. Rewriting an early message can invalidate the cached suffix, so Penro Loop weighs that cost against the savings from carrying fewer tokens on future requests.

## Harness support & exit matrix

Penro Loop requires two host capabilities to deliver its verified economics and task quality: **(1) projecting or rewriting historical `messages[]` before each model request** (natively or via a user-configured local API endpoint), and **(2) reading per-response `usage` counts**. We intentionally do **not** ship a degraded Skill-only fallback that cannot fold prior turns.

---
repo: "green-dalii/dsh-shift-router"
name: "dsh-shift-router"
description: "Two-tier model router for DeepSeek Harness — LLM-Judge routing, multi-model fallback chains, exponential-backoff failover, and task-level orchestration (DSH adaptation of pi-shift-router)"
readmeQualityOk: true
url: "https://github.com/green-dalii/dsh-shift-router"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [59, 41]
topics: ["agent-orchestration", "deepseek", "deepseek-harness", "deepseek-harness-plugin", "deepseek-harness-plugins", "dsh-plugin", "dsh-plugins", "llm-router", "ai-agents", "cordis"]
stars: 7
forks: 0
openIssues: 9
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-14T00:57:06Z"
lastCommitAt: "2026-12-16T14:47:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 67
undervaluedScore: 39
maintainers: ["green-dalii"]
openGraphImageUrl: "https://opengraph.githubassets.com/e09654359a327c3a2d2ebf0d03f889684c86331f62264fa9bad874b418572255/green-dalii/dsh-shift-router"
---

**English** · [简体中文](https://github.com/green-dalii/dsh-shift-router/blob/HEAD/README.zh-CN.md)

# dsh-shift-router

**A two-tier model router for DeepSeek Harness** — an LLM Judge sends each turn to the cheap Fast chain or the Smart chain by **expected cost**, with multi-model fallback chains, exponential-backoff failover, cache-aware switching, and task-level orchestration (Smart plans, Fast workers execute).

A DSH adaptation of [pi-shift-router](https://github.com/green-dalii/pi-shift-router).
Forked at its v1.0.0 and realigned through v1.6.0 since. Per-version status (aligned / adapted /
deliberately not ported) is the table in [ROADMAP.md § Upstream alignment](https://github.com/green-dalii/dsh-shift-router/blob/HEAD/ROADMAP.md#upstream-alignment);
the contract is [SPEC.md](https://github.com/green-dalii/dsh-shift-router/blob/HEAD/SPEC.md).

Routine turns shouldn't cost flagship money. The turns that matter shouldn't be left to a cheap model.

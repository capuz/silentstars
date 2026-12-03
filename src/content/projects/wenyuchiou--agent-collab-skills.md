---
repo: "WenyuChiou/agent-collab-skills"
name: "agent-collab-skills"
description: "Provider-neutral multi-agent collaboration skills (task splitter, context budget, debate, acceptance gate) + optional Python policy/checkpoint harness for Claude Code, Antigravity IDE (/swarm), codex-delegate, and antigravity-delegate."
readmeQualityOk: true
url: "https://github.com/WenyuChiou/agent-collab-skills"
homepage: "https://github.com/WenyuChiou/agent-collab-skills"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["agent-collaboration", "ai-agents", "claude-code", "claude-skills", "codex", "delegation", "gemini", "marketplace", "multi-agent", "orchestration"]
stars: 37
forks: 7
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-04-28T04:10:34Z"
lastCommitAt: "2026-12-03T02:59:21Z"
lastReleaseAt: "2026-09-04T23:07:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 27
maintainers: ["WenyuChiou"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1223161782/c6660473-67cb-4271-89b7-80c1db702131"
---

# Agent Collab Skills

> [繁體中文](https://github.com/WenyuChiou/agent-collab-skills/blob/HEAD/README.zh-TW.md) · [Public harness contract](https://github.com/WenyuChiou/agent-collab-skills/blob/HEAD/docs/public-harness-contract.md) · [Native lanes](https://github.com/WenyuChiou/agent-collab-skills/blob/HEAD/docs/native-lanes.md) · [0.6 migration](https://github.com/WenyuChiou/agent-collab-skills/blob/HEAD/docs/migration-0.6.md) · [0.5 migration](https://github.com/WenyuChiou/agent-collab-skills/blob/HEAD/docs/migration-0.5.md) · [0.4 migration](https://github.com/WenyuChiou/agent-collab-skills/blob/HEAD/docs/migration-0.4.md)

Provider-neutral multi-agent collaboration skills plus an optional, standard-library-first Python harness (`agent-collab-harness`) for bounded, resumable, human-authorized work.

Instead of replacing your host runtime (Claude Code or Antigravity IDE), Agent Collab adds portable coordination roles, context caps, adversarial debate, acceptance gates, and auditable policy checkpoints on top.

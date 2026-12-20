---
repo: "shrec/AIWorkHub"
name: "AIWorkHub"
description: "Open-source, local-first control plane for multi-model AI coding agents in VS Code and MCP: task DAGs, source intelligence, durable context and evidence-based review."
readmeQualityOk: true
url: "https://github.com/shrec/AIWorkHub"
homepage: "https://shrec.github.io/AIWorkHub/"
language: "Python"
languages: ["Python"]
languagePcts: [91]
topics: ["agent-orchestration", "developer-tools", "local-first", "vscode-extension", "ai-coding-agents", "claude-code", "code-review", "codex", "coding-agent", "context-engineering"]
stars: 12
forks: 3
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-07-20T13:09:58Z"
lastCommitAt: "2026-12-20T14:43:17Z"
lastReleaseAt: "2026-07-22T08:37:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 55
maintainers: ["shrec"]
openGraphImageUrl: "https://opengraph.githubassets.com/6f6000dc025a1d90baf12d8f844cbcec18a88dfeab5fc7008aaef2a47e8dd48b/shrec/AIWorkHub"
---

# AIWorkHub

  An open-source control plane for multi-model AI coding agents: it splits a large project into work cards, sends each card to the cheapest model that can do it, reviews every change against tests before it lands in your tree — and it is building AIWorkHub itself.

**Proof, from this repository's own history:**

- 1,984 commits since 2026-07-20, written through its own task loop
- 347 work cards accepted into its own tree
- 651 times a worker's change was sent back with code-level findings
- 621 independent reviewer passes
- 620 test files, about 262k lines of Python

**What makes it different:**

- Semantic edit: workers change hash-verified line ranges, never rewrite whole files.
- Review loop: mechanical gates and tests run first, then an independent reviewer reads the code; the manager accepts, returns with findings, or blocks — the same turn.

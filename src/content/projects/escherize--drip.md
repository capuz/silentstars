---
repo: "escherize/drip"
name: "drip"
description: "Causal issue DAG, linear proofs, and object capabilities for people and coding agents, written 100% in Blood."
readmeQualityOk: true
url: "https://github.com/escherize/drip"
homepage: "https://escherize.com/drip/"
language: "Shell"
languages: ["Shell", "JavaScript"]
languagePcts: [65, 35]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-24T06:12:16Z"
lastCommitAt: "2026-12-29T13:40:57Z"
lastReleaseAt: "2026-12-27T21:29:59Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 60
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/fd959efd2030f245495674657cc98aacdbfba66a977c0e369ee2bcf1eebcf4bb/escherize/drip"
---

# drip

drip is a single-binary work graph, event log, and capability layer for people running parallel coding agents (Claude Code, Codex, Antigravity, OpenCode).

When several agents work on a repo at once, listing tasks is the easy part. Four harder problems show up quickly:

1. **Authority boundaries** — keeping a worker inside its subtree and stopping runaway sub-agent loops.
2. **Independent verification** — stopping a builder (or any bot it spawns) from marking its own work done.
3. **Human-only approvals** — holding deploys, migrations, and deletions until a person signs off on the exact evidence.
4. **Catching up after stepping away** — seeing what finished, what is waiting on you (and why), and rewinding any run across harnesses.

Everything on this page compiles, passes tests, and is model-checked in `pkg/verify` today.

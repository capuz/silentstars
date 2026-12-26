---
repo: "kaushikray2/kicad-ai-router"
name: "kicad-ai-router"
description: "KiCad 10 plugin + backend: deterministic, gate-verified PCB routing with an LLM as strategy-only orchestrator"
readmeQualityOk: true
url: "https://github.com/kaushikray2/kicad-ai-router"
language: "Python"
languages: ["Python"]
languagePcts: [92]
stars: 12
forks: 1
openIssues: 44
closedIssues: 302
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-22T23:42:00Z"
lastCommitAt: "2026-12-26T20:37:44Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 96
undervaluedScore: 48
maintainers: ["kaushikray2"]
openGraphImageUrl: "https://opengraph.githubassets.com/db51a97230040e8e9fcb81e52434a019396702ebf5924c60ce4e4ab9ce6c0ad8/kaushikray2/kicad-ai-router"
---

# KiCad AI Router

Developed by [SiliconBrane Inc](https://www.siliconbrane.com)

KiCad AI Router is a routing and routing-repair system for KiCad 10.

The project started from a simple observation after a lot of experiments: large language models are terrible at geometry, but surprisingly useful for deciding what to try next.

Instead of letting an AI draw copper directly, KiCad AI Router uses deterministic routing tools that generate all board geometry. The AI, when enabled, only chooses strategies and tool ordering. Every change is verified before it is accepted.

If a routing step introduces new violations, it gets reverted.

The goal is not to replace PCB designers or compete with professional routing workflows. The goal is to automate as much of the repetitive routing work as possible while producing results that survive real KiCad verification.

---

## How it works

The system is built around a simple rule:

> The router decides. The gate judges.

Routing tools generate candidate changes. Those changes are then checked using:

- `kicad-cli` DRC
- Exact clearance validation
- Per-layer track accounting
- Connectivity checks
- Split-net analysis

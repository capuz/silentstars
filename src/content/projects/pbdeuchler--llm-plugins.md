---
repo: "pbdeuchler/llm-plugins"
name: "llm-plugins"
description: "Personal LLM Plugins for Claude Code"
readmeQualityOk: true
url: "https://github.com/pbdeuchler/llm-plugins"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [60, 40]
stars: 13
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-01-18T05:04:26Z"
lastCommitAt: "2026-12-10T18:47:47Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 65
undervaluedScore: 25
maintainers: ["pbdeuchler"]
openGraphImageUrl: "https://opengraph.githubassets.com/715d368edb126a87e1f4780ddfd9c2dc53c93f2e88a9b1648fdef86b0607b70d/pbdeuchler/llm-plugins"
---

# llm-plugins

Claude Code plugins for design, implementation, and development workflows. Largely stolen from [ed3d-plugins](https://github.com/ed3dai/ed3d-plugins), [ToB](https://github.com/trailofbits/skills), [davebcn87](https://github.com/davebcn87/pi-autoresearch) and ever so slightly modified.

## Plugins

### autoresearch

Autonomous single- or multi-objective experiment loop for any measurable target. Supports scalar running-best optimization as well as multi-objective epsilon-Pareto frontiers with hard metric guardrails (`min`/`max` bounds). Each experiment runs in an isolated subagent to keep controller context clean, while a deterministic stdlib evaluator (`autoresearch_eval.py`) handles benchmark timeouts, gate checks, drift-free Pareto dominance, per-objective MAD confidence scoring, JSONL persistence, and safe git state transitions.

```
/autoresearch:start [duration-minutes]
```

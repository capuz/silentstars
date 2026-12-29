---
repo: "MHKhan50/ChronoFact-AgentBench"
name: "ChronoFact-AgentBench"
description: "Tool-augmented temporal verification of time-qualified knowledge claims on TimeStress: text-only baseline vs a tool-using agent."
readmeQualityOk: true
url: "https://github.com/MHKhan50/ChronoFact-AgentBench"
language: "Python"
languages: ["Python", "TeX"]
languagePcts: [79, 21]
topics: ["agentic-ai", "ai-agents", "fact-checking", "llm", "nlp", "python", "temporal-reasoning"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-17T23:48:40Z"
lastCommitAt: "2026-12-29T22:48:59Z"
lastReleaseAt: "2026-11-20T14:54:59Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 30
maintainers: ["MHKhan50"]
openGraphImageUrl: "https://opengraph.githubassets.com/91837c6bb534a68e57baa593bb8caec11f113d1cc5fbda7504433727ba8badc8/MHKhan50/ChronoFact-AgentBench"
---

# ChronoFact-AgentBench

**Tool-Augmented Temporal Verification of Time-Qualified Knowledge Claims**

ChronoFact-AgentBench is a reproducible evaluation harness for comparing a text-only language-model baseline with a tool-using agent on historical claims whose validity changes over time. It uses the public **TimeStress** dataset and its three documented labels: `correct`, `incorrect`, and `transitional`.

> **Scope boundary:** the benchmark evaluates whether a supplied time context overlaps a supplied Wikidata-derived validity interval. It does **not** independently establish that the underlying historical fact is true, resolve historiographical disputes, or verify the original source.

## Research question

Does access to explicit date-interval tools improve a local language model's classification of time-qualified claims, especially for month/day precision and partially overlapping boundary contexts, compared with text-only prompting?

The project does not claim a new dataset or a new temporal-reasoning algorithm. Its contribution is a reproducible agent-evaluation protocol with explicit tool traces, abstention accounting, and granularity-specific metrics.

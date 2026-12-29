---
repo: "lpdink/wing-agent"
name: "wing-agent"
description: "Towards General Agent Runtime."
readmeQualityOk: true
url: "https://github.com/lpdink/wing-agent"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [54, 27]
stars: 9
forks: 1
openIssues: 37
closedIssues: 26
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-07-04T15:11:28Z"
lastCommitAt: "2026-12-29T17:07:33Z"
lastReleaseAt: "2026-11-28T17:10:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 83
undervaluedScore: 51
maintainers: ["lpdink"]
openGraphImageUrl: "https://opengraph.githubassets.com/f58fac5316d4e78ae137a057435ad3b49cf8446878338560ee306fd320ee9e8f/lpdink/wing-agent"
---

# wing-agent

> **⚠️ Experimental** — Expect breaking changes until v1.0.

Wing pairs a Rust terminal client (`wing`) with a native Go service (`wing-gateway`).
Both run without a Python interpreter. [Install Wing](#quick-start) or
[upgrade from 0.10.0](https://github.com/lpdink/wing-agent/blob/HEAD/docs/upgrade.md).

## Why wing?

**Your context is yours.** No hidden system prompts, no scaffolding injected behind your back. What the model sees is what you wrote — your prompt, your tools, your history. When a run goes sideways, you can read exactly what happened.

**Cache-first by construction.** We never rewrite the prefix a provider can cache: apart from compaction, the conversation only grows. Long sessions stay fast and cheap instead of being re-processed from scratch every turn.

**Lean tool schemas.** The built-in tools use the smallest schemas that still do the job — under 2K tokens of tool overhead in your window, not 10K. Fewer tokens spent describing tools is more room for your code.

---
repo: "lpdink/wing-agent"
name: "wing-agent"
description: "Towards General Agent Runtime."
readmeQualityOk: true
url: "https://github.com/lpdink/wing-agent"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [50, 50]
stars: 9
forks: 1
openIssues: 37
closedIssues: 26
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-07-04T15:11:28Z"
lastCommitAt: "2026-12-15T17:01:04Z"
lastReleaseAt: "2026-11-28T17:10:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 85
undervaluedScore: 51
maintainers: ["lpdink"]
openGraphImageUrl: "https://opengraph.githubassets.com/92bb45ce217a634a511ec58232d7b62565d859a50f5633e62fce3db4ca3ec266/lpdink/wing-agent"
---

# wing-agent

> **⚠️ Experimental** — Expect breaking changes until v1.0.

## Why wing?

**Your context is yours.** No hidden system prompts, no scaffolding injected behind your back. What the model sees is what you wrote — your prompt, your tools, your history. When a run goes sideways, you can read exactly what happened.

**Cache-first by construction.** We never rewrite the prefix a provider can cache: apart from compaction, the conversation only grows. Long sessions stay fast and cheap instead of being re-processed from scratch every turn.

**Lean tool schemas.** The built-in tools use the smallest schemas that still do the job — under 2K tokens of tool overhead in your window, not 10K. Fewer tokens spent describing tools is more room for your code.

## Built for machine speed

The TUI never re-renders the whole answer: markdown blocks are promoted once when they
close, and every frame re-renders only the live tail. A frame costs what is *on screen*,
not what the answer has grown to.

Same text, same terminal, four feed rates — scripted feeds, real rendering:

**30 tok/s** — a top-tier reasoning model.

**60 tok/s** — a current flagship.

**240 tok/s** — a fast "flash" tier.

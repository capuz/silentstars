---
repo: "lw-xiong/pycalc-pro"
name: "pycalc-pro"
description: "Exact math coprocessor for small LLMs (0.5B–8B): rational arithmetic, units, physics, repairable errors — stdlib-only Python library, CLI, MCP server."
readmeQualityOk: true
url: "https://github.com/lw-xiong/pycalc-pro"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai", "calculator", "llm-tools", "math", "math-engine", "physics", "python", "python-library", "unit-conversion", "exact-arithmetic"]
stars: 12
forks: 1
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 1
createdAt: "2025-10-30T11:23:31Z"
lastCommitAt: "2026-12-30T13:47:14Z"
lastReleaseAt: "2026-12-30T13:48:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 64
undervaluedScore: 51
maintainers: ["lw-xiong"]
openGraphImageUrl: "https://opengraph.githubassets.com/1d3a0ee4d115d1af065241d7066fafdfb112c10a7875470348d0753742595135/lw-xiong/pycalc-pro"
discussionCount: 2
promoted: true
---

https://github.com/user-attachments/assets/a5d24b6f-0321-4390-bd60-927fd0e7063d

**Exact math for small language models — one tool call, exact values, zero dependencies.**

[Download the 13-second demo (MP4)](https://github.com/lw-xiong/pycalc-pro/blob/HEAD/docs/assets/hero-film.mp4?raw=true)

[Install](#quick-start) · [Use as a tool](#three-ways-to-use-it) · [Benchmark](#does-it-help-small-models) · [Compare](#compared-with-other-tools) · [Limits](#limits) · [Roadmap](https://github.com/lw-xiong/pycalc-pro/blob/HEAD/docs/ROADMAP.md) · [Docs](https://github.com/lw-xiong/pycalc-pro/blob/HEAD/docs/PRIOR_ART.md)

**PyCalc Pro** is an exact numeric coprocessor for small language models (0.5B–8B). It is a stdlib-only Python package with four faces — library, CLI, stdio MCP server, and plain-text protocol — that give a model one deterministic `calc` tool. It accepts LLM-shaped math (`^`, `20% of 50`, `100 km/h`, `convert(100, C, F)`), returns exact rational/Decimal values with an `exact` flag, and returns typed errors with hints so a small model can repair a rejected call in one retry.

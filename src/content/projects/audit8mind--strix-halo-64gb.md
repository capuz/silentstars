---
repo: "audit8mind/strix-halo-64gb"
name: "strix-halo-64gb"
description: "Reproducible local LLM inference on AMD Strix Halo with 64 GB unified memory. Tested configurations, engine patches, real-world workloads and performance measurements."
readmeQualityOk: true
url: "https://github.com/audit8mind/strix-halo-64gb"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [76, 20]
stars: 7
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-12-19T10:29:22Z"
lastCommitAt: "2026-12-27T12:43:48Z"
lastReleaseAt: "2026-12-27T12:44:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 31
maintainers: ["audit8mind"]
openGraphImageUrl: "https://opengraph.githubassets.com/7174f710117befd3fb505b4cfec3ab45003085f9507a2ffc5fba52fe188559a4/audit8mind/strix-halo-64gb"
---

# Strix Halo 64 GB

How far can you push local LLM inference on 64 GB of unified memory?

Independent experiments on a Ryzen AI Max+ 395 with a Radeon 8060S.
We measure how inference engines handle long contexts, memory pressure,
speculative decoding and real-world coding agent workloads.

## Independent engine investigations

### Field notes · 26–27 December 2026

- [Nano on Strata](https://github.com/audit8mind/strix-halo-64gb/blob/HEAD/benchmarks/nano-strata.md) · 132,096 fresh tokens tested with a 256K limit. Returning to a parked conversation restored 4,181 of 4,195 tokens.
- [Muse Glimmer 1.5](https://github.com/audit8mind/strix-halo-64gb/blob/HEAD/benchmarks/muse-runtime.md) · Slot budgets, draft depth and a 6.7 s wait before the third request's first prefill block.
- [Nano and Qwen](https://github.com/audit8mind/strix-halo-64gb/blob/HEAD/benchmarks/nano-qwen.md) · Nano requested two revisions without another user turn. In separate runs it answered three and four side questions while Qwen worked.

### Crucible 0.56.0 · Mistral 5 Nano on 64 GB

25 December 2026 · 1,001 completed turns across 128K, 256K and 384K configurations.

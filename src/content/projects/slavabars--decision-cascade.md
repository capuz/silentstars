---
repo: "slavabars/decision-cascade"
name: "decision-cascade"
description: "Local, open-source decision engine with typed, calibrated outputs (Noul/Choice/Score), a cheap→strong cascade, and the SystemOne /v1/systemone protocol. Jev-compatible, self-hosted. Apache-2.0."
readmeQualityOk: true
url: "https://github.com/slavabars/decision-cascade"
homepage: "https://huggingface.co/slavabars/decision-cascade-packs"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["calibration", "cascade", "decision-making", "llm", "model-routing", "uncertainty-quantification", "huggingface", "calibrated-decisions", "decision-engine", "llm-routing"]
stars: 123
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-13T07:46:57Z"
lastCommitAt: "2026-12-12T18:53:49Z"
lastReleaseAt: "2026-10-28T21:25:11Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 79
undervaluedScore: 33
maintainers: ["slavabars"]
openGraphImageUrl: "https://opengraph.githubassets.com/9bfe224db453a00b99b03c8b23867597f6f09c2db64f399e7fc48a372b44ec6d/slavabars/decision-cascade"
discussionCount: 0
---

# decision-cascade

[Русский](https://github.com/slavabars/decision-cascade/blob/main/README.ru.md) · **English**

A local, machine-native decision engine in the spirit of **Jev (TypeSafe AI)** — open source, running entirely on your hardware, with the full loop "train → calibrate → evaluate → deploy".

Instead of asking an LLM to generate an answer, the model **decides**: a state becomes features, and decision heads return **typed, probabilistic, calibrated** answers — Noul (yes/no), Choice (pick an option), Score (value on a scale) — without generating a single token.

**Status: stable (1.16.4).** The API contract (`schema_version = "1"`), the pack format and the meaning of `DECISION_*` variables do not break inside `1.x`: changes land only in a major, with a two-minor deprecation window. What exactly is promised, which surfaces are still beta and how deprecation is announced — see [`docs/stability.md`](https://github.com/slavabars/decision-cascade/blob/main/docs/stability.md).

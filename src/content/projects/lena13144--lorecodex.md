---
repo: "lena13144/lorecodex"
name: "lorecodex"
description: "Serverless tree-indexed lossless source-text database for SillyTavern & long-form fiction — BM25F, alias grep, optional vector cross-fire & full-body rerank."
originalDescription: "Serverless tree-indexed lossless source-text database for SillyTavern & long-form fiction — BM25F, alias grep, optional vector cross-fire & full-body rerank."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/lena13144/lorecodex"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [87]
stars: 25
forks: 3
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-22T01:14:29Z"
lastCommitAt: "2026-12-17T10:21:38Z"
lastReleaseAt: "2026-11-26T14:34:09Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 50
maintainers: ["lena13144", "BeiWay1145"]
openGraphImageUrl: "https://opengraph.githubassets.com/68af2e87fdab582a74d41f1ce6646e00de700ff52c6924e1463e90b7752a57b2/lena13144/lorecodex"
---

# LoreCodex (`st-tree-lore`)

**Let characters flip through the original work while roleplaying: build an entire novel or game plot into a directory tree, and before each conversation turn a retrieval model looks up the original text scenes and hands them to the main generation model.**

> The early idea was inspired by [PageIndex](https://github.com/VectifyAI/PageIndex) (vector-free directory retrieval). After being tested on tens of millions of characters, it evolved, and **v4.0 has fully converged to a purely zero-vector Agentic Search**: a flat, high-quality episode-based foundation + deterministic in-memory tools (character timelines, alias Grep, episode-level `±1` hard character pruning) + cheap parallel Decision scanning of all episodes (automatic load balancing across multiple Keys).
>
> **v4.0.0 upgrade and compatibility notes**: This version removes the legacy Hybrid (Rerank→4D Decision) cascade from the main engine, as well as the large-volume prose LLM calls on the library-building side.

---
repo: "tardellirs/mteb-br"
name: "mteb-br"
description: "MTEB Portuguese — Massive Text Embedding Benchmark for Brazilian Portuguese"
readmeQualityOk: true
url: "https://github.com/tardellirs/mteb-br"
language: "Python"
languages: ["Python"]
languagePcts: [94]
stars: 13
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-07T19:19:27Z"
lastCommitAt: "2026-12-08T13:44:20Z"
lastReleaseAt: "2026-06-30T23:32:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 49
undervaluedScore: 18
maintainers: ["tardellirs"]
openGraphImageUrl: "https://opengraph.githubassets.com/a066b3dc9d6a314ab113f02adbf917f7bf50937dce8ceffd5656c726da7870ea/tardellirs/mteb-br"
---

# MTEB-BR

**Massive Text Embedding Benchmark for Brazilian Portuguese**

A public benchmark for evaluating text embedding models on **native Brazilian Portuguese**, built as a thin extension on top of the [`mteb`](https://github.com/embeddings-benchmark/mteb) library.

**Live leaderboard**: <https://huggingface.co/spaces/MTEB-BR/leaderboard>

## Versions

| Version | Tasks | Models | Where |
|---|---|---|---|
| **MTEB-BR (por, v1)**: current | 21 | **181**: 162 on all 21 tasks (139 open-weight + 23 commercial APIs), plus 19 search-only models (17 late-interaction, shimmer, BM25) | [Live leaderboard](https://huggingface.co/spaces/MTEB-BR/leaderboard) · being upstreamed to `mteb` ([#5936](https://github.com/embeddings-benchmark/mteb/pull/5936)) |
| Paper version | 22 | 93: 73 open-weight + 20 commercial APIs | [arXiv 2607.04581](https://arxiv.org/abs/2607.04581) · [paper leaderboard](https://mteb-br-leaderboard.static.hf.space/paper-v0/index.html) · this package (tag [`paper-v0`](https://github.com/tardellirs/mteb-br/tree/paper-v0)) |

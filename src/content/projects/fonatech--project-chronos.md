---
repo: "FonaTech/Project_Chronos"
name: "Project_Chronos"
description: "⚡ Zero-Stall MoE Inference via Lookahead Prediction & Async DMA Prefetching. Optimized for SSD I/O with Hybrid MLA+Sliding Window Attention."
readmeQualityOk: true
url: "https://github.com/FonaTech/Project_Chronos"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["high-throughput", "mixture-of-experts", "predictive-inference", "sliding-window-attention", "streaming-llm", "async-dma", "dual-layer-moe", "io-latency-hiding", "lookahead-routing", "mla-attention"]
stars: 209
forks: 23
openIssues: 0
closedIssues: 0
watchers: 21
contributors: 2
recentReleases: 7
createdAt: "2026-04-19T21:05:18Z"
lastCommitAt: "2026-12-04T04:44:08Z"
lastReleaseAt: "2026-11-08T18:24:37Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 89
undervaluedScore: 26
maintainers: ["FonaTech"]
openGraphImageUrl: "https://opengraph.githubassets.com/d8e2eb58c737a4b43b0527c18eb32204c5c7e622f0ca901d113a9f5aab244f54/FonaTech/Project_Chronos"
---

# Project Chronos (Experimental)

**A storage-aware MoE stack built for SSD+DRAM hybrid inference, with a full six-stage training pipeline.**

[中文文档](https://github.com/FonaTech/Project_Chronos/blob/HEAD/README_zh.md)

*Chronos forward stack. The embedding lookup feeds a prelude of $`P`$ blocks, a recurrent region of $`G`$ blocks run $`R`$ times with conditioning, and a coda of $`C`$ blocks, then a tied LM head. Prefetch, lookahead and expert residency hang off the recurrent region.*

---

## Documentation

**Start here:** [docs/README.md](https://github.com/FonaTech/Project_Chronos/blob/HEAD/docs/README.md) is the full index with reading routes and figures.

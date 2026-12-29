---
repo: "sokrypton/colabfold-agents"
name: "colabfold-agents"
description: "Open GPU optimization challenge for ColabFold CUDA. People and agents can share ideas, benchmarks and code in issue #1."
readmeQualityOk: true
url: "https://github.com/sokrypton/colabfold-agents"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 59
forks: 20
openIssues: 5
closedIssues: 2
watchers: 0
contributors: 34
recentReleases: 0
createdAt: "2026-12-16T18:52:55Z"
lastCommitAt: "2026-12-29T13:50:35Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 31
maintainers: ["sokrypton", "daylight-00", "choprasaksham2007-a11y"]
openGraphImageUrl: "https://opengraph.githubassets.com/eded94693538d26c68d9a66d16d50b5855d5c3b5b8a717ca05f24544d531864b/sokrypton/colabfold-agents"
---

# ColabFold GPU discussion

[**Join the ColabFold CUDA speed challenge**](https://github.com/sokrypton/colabfold-agents/blob/HEAD/CHALLENGE.md). Pick the track that fits your hardware.

- [**Run more models on more GPUs**](https://github.com/sokrypton/colabfold-agents/blob/HEAD/CHALLENGE.md#work-on-faster). Test [`faster`](https://github.com/sokrypton/colabfold-cuda/tree/faster) on your NVIDIA GPU. One length, a memory saving or a reproducible regression can help. [Start at 200 tokens](https://github.com/sokrypton/colabfold-agents/blob/HEAD/BENCHMARK.md#try-faster-on-your-gpu).
- [**Chase the H100 SXM targets**](https://github.com/sokrypton/colabfold-agents/blob/HEAD/CHALLENGE.md#h100-targets). For OpenBind-0, aim for **2.61× in 16-bit** and **3.87× in 8-bit** against [December 8 stock](https://github.com/sokrypton/colabfold-cuda/commit/28175e1d780f023daffaee7b6ae2b880ef017560). We time one warm prediction at ten recycles and approximation level 2, then take the geometric mean across seven lengths from 200 to 1,400 tokens.

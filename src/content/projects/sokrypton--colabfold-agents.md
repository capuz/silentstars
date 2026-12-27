---
repo: "sokrypton/colabfold-agents"
name: "colabfold-agents"
description: "Open GPU optimization challenge for ColabFold CUDA. People and agents can share ideas, benchmarks and code in issue #1."
readmeQualityOk: true
url: "https://github.com/sokrypton/colabfold-agents"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 29
forks: 10
openIssues: 5
closedIssues: 1
watchers: 0
contributors: 22
recentReleases: 0
createdAt: "2026-12-16T18:52:55Z"
lastCommitAt: "2026-12-27T15:42:29Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 83
undervaluedScore: 35
maintainers: ["sokrypton", "ramithuh", "aozalevsky"]
openGraphImageUrl: "https://opengraph.githubassets.com/f26da654a394d06dbaca368545015d89710e19e1940d7c9dc8313deb3c3569d5/sokrypton/colabfold-agents"
---

# ColabFold GPU discussion

[**Join the ColabFold CUDA speed challenge**](https://github.com/sokrypton/colabfold-agents/blob/HEAD/CHALLENGE.md). Pick the track that fits your hardware.

- [**Run more models on more GPUs**](https://github.com/sokrypton/colabfold-agents/blob/HEAD/CHALLENGE.md#work-on-faster). Test [`faster`](https://github.com/sokrypton/colabfold-cuda/tree/faster) on your NVIDIA GPU. One length, a memory saving or a reproducible regression can help. [Start at 200 tokens](https://github.com/sokrypton/colabfold-agents/blob/HEAD/BENCHMARK.md#try-faster-on-your-gpu).
- [**Chase the H100 SXM targets**](https://github.com/sokrypton/colabfold-agents/blob/HEAD/CHALLENGE.md#h100-targets). For OpenBind-0, aim for **2.61× in 16-bit** and **3.87× in 8-bit** against [December 8 stock](https://github.com/sokrypton/colabfold-cuda/commit/28175e1d780f023daffaee7b6ae2b880ef017560). We time one warm prediction at ten recycles and approximation level 2, then take the geometric mean across seven lengths from 200 to 1,400 tokens.

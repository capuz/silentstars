---
repo: "HawkBearPig/dgpp"
name: "dgpp"
description: "Optimized inference for the DGX Spark and spark clusters"
readmeQualityOk: true
url: "https://github.com/HawkBearPig/dgpp"
language: "C++"
languages: ["C++", "Cuda"]
languagePcts: [64, 24]
stars: 158
forks: 35
openIssues: 20
closedIssues: 52
watchers: 3
contributors: 15
recentReleases: 10
createdAt: "2026-09-11T16:35:58Z"
lastCommitAt: "2026-12-15T09:56:10Z"
lastReleaseAt: "2026-12-08T22:25:21Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 94
undervaluedScore: 33
maintainers: ["noreply", "HawkBearPig", "LuftFuchs"]
openGraphImageUrl: "https://opengraph.githubassets.com/69488eec54aa852ceb70471c2bf1c48ce280610b8c5b55432c25d0d012d8869f/HawkBearPig/dgpp"
discussionCount: 0
---

# DGPP

DGPP is a C++ and CUDA inference engine for NVIDIA DGX Spark (GB10)
systems. It serves large mixture-of-experts and dense language models
through an OpenAI-compatible HTTP API on one Spark, or on two or four
Sparks joined by tensor parallelism over RoCE. The repository holds the
whole stack: CUDA kernels, RDMA collectives, tokenizer, Jinja
chat-template interpreter, scheduler, prefix cache, HTTP service, the
cluster launcher and the deployment templates.

## Why DGPP

- **Built for the Spark.** The GB10's 128 GB of unified memory, its
  tensor cores and its single 200 Gb RoCE port shape every design
  decision: the memory plan, the kernels, the collectives and the NVMe
  tier are written for this box rather than adapted to it.
- **Scales across Sparks.** Two or four nodes serve one model through
  tensor parallelism over RoCE, with the collectives captured inside the
  decode graph. The ranks behave as one machine: rank 0 journals every
  admission, every peer replays the same schedule and checks a digest of
  its operation stream each tick.

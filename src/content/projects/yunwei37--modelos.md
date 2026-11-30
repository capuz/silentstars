---
repo: "yunwei37/modelos"
name: "modelos"
description: "ModelOS: a bare-metal operating system for LLM inference and training. It boots straight into the model, drives the GPU from ring 0 and serves models over HTTP."
readmeQualityOk: true
url: "https://github.com/yunwei37/modelos"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [57, 33]
topics: ["bare-metal", "gpu", "inference-server", "llm", "llm-inference", "operating-system", "os-kernel", "rust"]
stars: 66
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-31T04:16:59Z"
lastCommitAt: "2026-11-30T12:40:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 30
maintainers: ["yunwei37"]
openGraphImageUrl: "https://opengraph.githubassets.com/9049d5e32b665c9586995d20bd0055c7c4c2dfb734cee0e8a7510c61fd185510/yunwei37/modelos"
---

Boot it on a GPU machine and it comes up serving models.

---

ModelOS is an operating system built for models, written in Rust. It has no
processes, no user space and no file system. The machine runs one kernel, and
what that kernel manages are models: their weights, KV caches, experts and GPU
programs. It drives the GPU itself from ring 0, takes its GPU kernels
unchanged from production binaries (cuBLAS, Strata, SGLang), and answers
HTTP/SSE requests with tokenization, batching and GPU launch all on one core.

Give it a GPU, on bare metal or in a KVM guest with the GPU passed through,
and boot it. It is designed for OS-level RSI (recursive self-improvement).

## Highlights

Measured on one NVIDIA RTX 5090 (32 GB).

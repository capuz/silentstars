---
repo: "infervisor/plow"
name: "plow"
description: "Packet Language for On-device Warps — a GPU inference compiler and runtime"
readmeQualityOk: true
url: "https://github.com/infervisor/plow"
homepage: "https://infervisor.ai/plow"
language: "Rust"
languages: ["Rust"]
languagePcts: [54]
topics: ["compiler", "cuda", "gpu", "inference", "lean4", "rocm", "rust"]
stars: 34
forks: 16
openIssues: 4
closedIssues: 1
watchers: 1
contributors: 7
recentReleases: 2
createdAt: "2026-08-10T15:56:09Z"
lastCommitAt: "2026-12-31T10:27:05Z"
lastReleaseAt: "2026-10-13T08:52:28Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 81
undervaluedScore: 42
maintainers: ["lavabokam", "shaswot16"]
openGraphImageUrl: "https://opengraph.githubassets.com/0c0e6c2f43a9b5ce7a1194d0f15a85531996018b01c5608b0be1d5bd30eb92c9/infervisor/plow"
---

# plow

**An open-source inference engine.**

Plow compiles models ahead of time and runs them on your hardware. It includes
an OpenAI-compatible API, streaming responses, and backends for NVIDIA GPUs,
AMD GPUs, Apple Silicon, and CPUs.

Built by [Infervisor](https://infervisor.ai). Licensed under [Apache 2.0](https://github.com/infervisor/plow/blob/HEAD/LICENSE).

[Get started](#get-started) · [Build from source](#build-from-source) ·
[Configuration](https://github.com/infervisor/plow/blob/HEAD/docs/flags-reference.md) · [Architecture](https://github.com/infervisor/plow/blob/HEAD/docs/arch/00-overview.md)

## Get started

You need a compatible model build, enough memory, and the model's checkpoint.
GPU serving also requires the vendor's driver. Check the
[model catalog](https://infervisor.ai/models) for available model and hardware
combinations.

Install the runtime:

```bash
curl -fsSL https://pdist.infervisor.ai/install.sh | sh
```

Choose a model from the catalog and provide its local checkpoint. For example,
on hardware with a compatible Kimi-K3 build:

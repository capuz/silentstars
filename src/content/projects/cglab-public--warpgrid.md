---
repo: "cglab-public/warpgrid"
name: "warpgrid"
description: "Bare-metal C++20/GPU (CUDA, ROCm & Apple Metal) LLM inference engine"
readmeQualityOk: true
url: "https://github.com/cglab-public/warpgrid"
language: "C++"
languages: ["C++", "Cuda"]
languagePcts: [32, 29]
stars: 145
forks: 27
openIssues: 3
closedIssues: 14
watchers: 0
contributors: 12
recentReleases: 10
createdAt: "2026-11-24T14:08:30Z"
lastCommitAt: "2026-12-29T17:23:55Z"
lastReleaseAt: "2026-11-30T21:42:14Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 95
undervaluedScore: 34
maintainers: ["dpolistwm", "caiosalgado", "ioannisnousias"]
openGraphImageUrl: "https://opengraph.githubassets.com/fff9585c4256dfdbab302d4f43fea61e4ae52d9c9d2fb4c5c4e87a7aeb8212a8/cglab-public/warpgrid"
---

Bare-metal C++20/GPU LLM inference engine for unified-memory workstations &amp; local accelerators.

---

## Why `warpgrid`?

Modern LLM serving frameworks like vLLM are extraordinary pieces of software — engineered for datacenter fleets of H100/B200 GPUs with 3–8 TB/s of HBM bandwidth and hundreds of supported model architectures.

**Unified-memory workstations and local GPUs play by completely different physics:**

1. **Memory bandwidth is the entire game.** Machines like NVIDIA DGX Spark (GB10, `222 GB/s` LPDDR5X, `121 GiB` unified RAM) and Apple Silicon workstations pair huge unified memory pools with modest bandwidth compared to datacenter HBM. Every redundant DRAM read, extra kernel launch, or unquantized BF16 weight matrix directly caps `tok/s`.
2. **Novel architectures outrun generic frameworks.** Next-generation models like Thinking Machines' `Inkling-2-Mini` — with 4× looped transformer layers, Attention Residuals (`AttnRes`), dynamic short-convolutions (`sconv`), 128-expert NVFP4 MoE, and `DSpark` Markov speculative drafting — pay a steep tax in Python dispatch and generic fallback kernels.
3.

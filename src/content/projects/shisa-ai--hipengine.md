---
repo: "shisa-ai/hipEngine"
name: "hipEngine"
description: "Fast, ROCm-native LLM inference for AMD Radeon GPUs, optimized for Strix Halo, RX 7900 XTX and W7900."
readmeQualityOk: true
url: "https://github.com/shisa-ai/hipEngine"
language: "Python"
languages: ["Python"]
languagePcts: [89]
topics: ["amd", "gfx1100", "gfx1151", "gguf", "hip", "llm-inference", "local-llm", "radeon", "rocm", "strix-halo"]
stars: 106
forks: 3
openIssues: 3
closedIssues: 13
watchers: 3
contributors: 2
recentReleases: 1
createdAt: "2026-05-15T08:02:37Z"
lastCommitAt: "2026-12-27T18:21:28Z"
lastReleaseAt: "2026-10-06T23:40:39Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 96
undervaluedScore: 34
maintainers: ["lhl"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f20ee1e453ce7a1638feebf0d90eeed2dad914557a95aa690ce13d81dc731e1/shisa-ai/hipEngine"
---

# hipEngine

hipEngine is a ROCm-native local inference engine built primarily for AMD
Radeon GPUs. It pairs a small Python host with custom HIP kernels for torch-free
model loading, generation, and OpenAI-compatible serving on supported hardware.

**Current release: v0.13.0.** Adds NemoChonk Flash 422B on Strix Halo and 256K context for Qwen4-35B-A3B on 24 GB cards, and fixes Qwen 4 servers that could stall beside other GPU programs.
See the [release notes](https://github.com/shisa-ai/hipEngine/blob/HEAD/CHANGELOG.md#v0130---2026-12-28) for scope and limitations.

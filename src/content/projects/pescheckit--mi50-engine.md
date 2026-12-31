---
repo: "pescheckit/mi50-engine"
name: "mi50-engine"
description: "Qwen4-35B-A3B on AMD MI50 (gfx906): Ruby, llama.cpp and vLLM, our patches, model recipe and benchmarks"
readmeQualityOk: true
url: "https://github.com/pescheckit/mi50-engine"
language: "Python"
languages: ["Python"]
languagePcts: [91]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-17T12:36:53Z"
lastCommitAt: "2026-12-31T11:22:54Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 44
maintainers: ["pescheck-bram"]
openGraphImageUrl: "https://opengraph.githubassets.com/99459c6135b7eb533c6b925b8dd400a5be52de986925f6599bbc3c16b4230ff0/pescheckit/mi50-engine"
---

# mi50-engine

Fast chat, images and video on AMD Instinct MI50 32 GB (gfx906) cards: the engines, our patches and settings for
each, a model file that runs faster, and the benchmarks behind every choice. Every engine is published as an image
with all patches in it (see [Images](#images)).

## Speed on one card

Every number is **one MI50**, first run against now. The page of each engine shows what each improvement gave.

**Chat**: Qwen4-35B-A3B, one chat:

| Engine | | First run | Now | Improvement |
|---|---|--:|--:|--:|
| **[Ruby](https://github.com/pescheckit/mi50-engine/blob/HEAD/ruby/)** | chat | 98.7 tok/s | **222 tok/s** | **2.2x as fast** |
| | code | 130 tok/s | **289 tok/s** | **2.2x as fast** |
| | long prompt | 1192 tok/s | **2534 tok/s** | **2.1x as fast** |
| **[llama.cpp](https://github.com/pescheckit/mi50-engine/blob/HEAD/llamacpp/)** | chat | 62 tok/s | **73 tok/s** | **1.18x as fast** |
| | code | 77 tok/s | **94 tok/s** | **1.22x as fast** |
| | prompt | 961 tok/s | **1108 tok/s** | **1.15x as fast** |
| **[vLLM](https://github.com/pescheckit/mi50-engine/blob/HEAD/vllm/)** | chat | 66.9 tok/s | **75.5 tok/s** | **1.13x as fast** |

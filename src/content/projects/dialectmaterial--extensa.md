---
repo: "dialectmaterial/extensa"
name: "extensa"
description: "Run a 35B model at 200+ tok/s on an 8 GB VRAM GPU with 1M context. OpenAI & Anthropic APIs."
readmeQualityOk: true
url: "https://github.com/dialectmaterial/extensa"
language: "C++"
languages: ["C++", "Cuda"]
languagePcts: [63, 35]
topics: ["blackwell", "cpp20", "cuda", "dflash2", "inference-engine", "io-uring", "llm-inference", "moe", "nvfp4", "openai-api"]
stars: 333
forks: 34
openIssues: 4
closedIssues: 5
watchers: 3
contributors: 6
recentReleases: 10
createdAt: "2026-12-04T14:53:03Z"
lastCommitAt: "2026-12-24T10:18:08Z"
lastReleaseAt: "2026-12-16T19:47:13Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 85
undervaluedScore: 27
maintainers: ["dialectmaterial", "WillyTsai1006", "KGoldenboy"]
openGraphImageUrl: "https://opengraph.githubassets.com/53f8302f522101e62a938f5d85219ff40f3a1857104c4f13d68d3f092873d53a/dialectmaterial/extensa"
discussionCount: 0
---

— René Descartes, <em>Principles of Philosophy</em>, Part II, §21 (1644)

**Extensa** runs **Qwen4-35B-A3B** (~36 GB of active weights) on an **8 GB laptop GPU** (200+ tok/s single-stream chat on an RTX 5060 Laptop 8 GB in the `v0.8.0` benchmarks below), straight from raw Hugging Face safetensors. One native C++20/CUDA binary with zero Python at runtime, serving both OpenAI and Anthropic APIs for your coding agents.

## Quick Start

### 1. Install Extensa & download model weights

Grab a prebuilt Linux binary from [Releases](https://github.com/dialectmaterial/extensa/releases/latest) (unpacked as `./extensa`; ships `sm_89` for RTX 40 / Ada with CUDA 12.8 + driver 570+ and `sm_120a` for RTX 50 / consumer Blackwell with CUDA 13.1 + driver 580+, requiring glibc 2.39+ / Ubuntu 24.04+, `liburing`, PCRE2, and an installed CUDA runtime with cuBLAS — RTX 30 and older must build from source), or build from source in three lines (produces `./build/extensa`):

```bash
git clone https://github.com/dialectmaterial/extensa.git && cd extensa
python3 configure.py --models=qwen4_moe
ninja
```

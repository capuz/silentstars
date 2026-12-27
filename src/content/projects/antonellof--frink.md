---
repo: "antonellof/frink"
name: "frink"
description: "Pure-Rust GGUF inference engine with quantized CPU, Metal & CUDA kernels, MoE support, OpenAI-compatible server. Benchmarked head-to-head against llama.cpp."
readmeQualityOk: true
url: "https://github.com/antonellof/frink"
homepage: "https://www.fratepietro.com/2026/frink-rust-alternative-to-llama-cpp/"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
topics: ["ai", "inference", "inference-engine", "llm-inference", "rust", "local-llm"]
stars: 79
forks: 12
openIssues: 25
closedIssues: 210
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2026-08-04T15:28:10Z"
lastCommitAt: "2026-12-27T15:24:58Z"
lastReleaseAt: "2026-08-20T15:07:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 36
maintainers: ["antonellof", "njetty"]
openGraphImageUrl: "https://opengraph.githubassets.com/7436f45bfe2ee0f7c6e58de3e8f493984cb0c63dce3bc3e55f55d0a05ab03fc1/antonellof/frink"
---

**A pure-Rust GGUF inference engine. Dense and MoE, on CPU, Apple Metal, or CUDA.**

**[Features](https://github.com/antonellof/frink/blob/HEAD/docs/FEATURES.md)** ·
**[Models](https://github.com/antonellof/frink/blob/HEAD/docs/MODELS.md)** ·
**[CLI](https://github.com/antonellof/frink/blob/HEAD/docs/CLI.md)** ·
**[API](https://github.com/antonellof/frink/blob/HEAD/docs/API.md)** ·
**[Config](https://github.com/antonellof/frink/blob/HEAD/docs/CONFIG.md)** ·
**[Benchmarks](https://github.com/antonellof/frink/blob/HEAD/benchmarks/README.md)** ·
**[Studio UI](https://github.com/antonellof/frink/blob/HEAD/ui/)** ·
**[Agents](https://github.com/antonellof/frink/blob/HEAD/docs/AGENTS_COOKBOOK.md)** ·
**[Roadmap](https://github.com/antonellof/frink/blob/HEAD/docs/plans/north-star.md)** ·
**[Changelog](https://github.com/antonellof/frink/blob/HEAD/CHANGELOG.md)** ·
**[Contributing](https://github.com/antonellof/frink/blob/HEAD/CONTRIBUTING.md)**

---

Frink loads GGUF checkpoints and runs them on the hardware you already
own. It does not bind to llama.cpp or wrap ggml: the loader, the
quantized kernels, attention and expert routing are written here, in
Rust.

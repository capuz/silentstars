---
repo: "antonellof/frink"
name: "frink"
description: "Pure-Rust GGUF inference engine with quantized CPU, Metal & CUDA kernels, MoE support, OpenAI-compatible server. Benchmarked head-to-head against llama.cpp."
readmeQualityOk: true
url: "https://github.com/antonellof/frink"
homepage: "https://www.fratepietro.com/frink/"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
topics: ["ai", "inference", "inference-engine", "llm-inference", "rust", "local-llm"]
stars: 80
forks: 12
openIssues: 25
closedIssues: 215
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2026-08-04T15:28:10Z"
lastCommitAt: "2026-12-29T22:52:23Z"
lastReleaseAt: "2026-08-20T15:07:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 36
maintainers: ["antonellof"]
openGraphImageUrl: "https://opengraph.githubassets.com/adf141f3f2aadfe41fc6a8d8e0b6ddc39224b257b4b04798c07e880d934a1956/antonellof/frink"
---

**A GGUF inference engine in pure Rust, for CPU, Apple Metal and CUDA.**

[Documentation](https://antonellof.github.io/frink/) ·
[Commands](https://github.com/antonellof/frink/blob/HEAD/docs/reference/commands.md) ·
[HTTP API](https://github.com/antonellof/frink/blob/HEAD/docs/reference/http.md) ·
[Models](https://github.com/antonellof/frink/blob/HEAD/docs/reference/models.md) ·
[Features](https://github.com/antonellof/frink/blob/HEAD/docs/FEATURES.md) ·
[Benchmarks](https://github.com/antonellof/frink/blob/HEAD/benchmarks/README.md) ·
[Agents](https://github.com/antonellof/frink/blob/HEAD/docs/AGENTS_COOKBOOK.md) ·
[Roadmap](https://github.com/antonellof/frink/blob/HEAD/docs/plans/north-star.md) ·
[Changelog](https://github.com/antonellof/frink/blob/HEAD/CHANGELOG.md)

Frink runs GGUF language models from the command line or behind an
OpenAI-compatible server. The loader, kernels, attention and expert
routing are written in Rust, with no C or C++ engine underneath.
Commands and flags are the same as in llama.cpp, the reference it is
tested against.

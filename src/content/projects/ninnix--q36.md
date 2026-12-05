---
repo: "Ninnix/q36"
name: "q36"
description: "Qwen3.8-27B and Qwen3.6-35B-A3B local inference engine for Vulkan and Metal"
readmeQualityOk: true
url: "https://github.com/Ninnix/q36"
language: "C"
languages: ["C"]
languagePcts: [74]
topics: ["bc-250", "c", "coding-agent", "gguf", "inference-engine", "llm-inference", "local-llm", "moe", "openai-compatible", "quantization"]
stars: 90
forks: 10
openIssues: 2
closedIssues: 3
watchers: 6
contributors: 5
recentReleases: 0
createdAt: "2026-07-21T16:07:34Z"
lastCommitAt: "2026-12-05T12:24:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 29
maintainers: ["Ninnix", "Trecto34"]
openGraphImageUrl: "https://opengraph.githubassets.com/9135915e60d0dcd240f990c23ff3db25603d0a142aafe05593407e14bde43163/Ninnix/q36"
---

**QuarkStar** is a small native inference engine for **Qwen3.6-35B-A3B**,
**Qwen3.8-27B**, **Qwen3.8 Flash Next**, **Qwen4-35B-A3B**, and **Inkling 2 Mini**.
It is self-contained and deliberately narrow, not a general GGUF runner.
Use the GGUF files the project provides; they are part of the project itself.
The main paths are model-specific Vulkan and Metal graph executors with
Q36-specific loading, prompt rendering, tool calls, KV state, HTTP server,
and coding agent. The repository also includes tools and data for GGUF,
imatrix, quality, and speed.

This project would not exist without **DwarfStar**, **llama.cpp and GGML**, make
sure to read the acknowledgements section, a big thank you to Salvatore Sanfilippo
aka Antirez and Georgi Gerganov and all the other contributors.

Supported runtimes:

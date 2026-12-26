---
repo: "ghyathmoussa/rLLM"
name: "rLLM"
description: "A lightweight, single-binary LLM inference engine built in Rust. It offers low-latency token streaming, continuous batching, and memory-efficient caching via an OpenAI-compatible API"
readmeQualityOk: true
url: "https://github.com/ghyathmoussa/rLLM"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
stars: 27
forks: 2
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-05-13T11:18:51Z"
lastCommitAt: "2026-12-26T20:47:36Z"
lastReleaseAt: "2026-07-02T12:01:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 94
undervaluedScore: 33
maintainers: ["ghyathmoussa"]
openGraphImageUrl: "https://opengraph.githubassets.com/ffa9f5799dff66be52302ca58a61dbb2c77390d09f23edcc1f74ccf5ca0cb039/ghyathmoussa/rLLM"
fundingLinks: ["GITHUB:https://github.com/ghyathmoussa"]
discussionCount: 12
---

---

## Overview

rLLM is an LLM inference engine built in Rust. It leverages Rust's memory safety guarantees, zero-cost abstractions, and freedom from the Python GIL to deliver predictable performance and a single-binary deployment.

What rLLM provides:
- OpenAI-compatible HTTP API (drop-in replacement for OpenAI clients)
- Anthropic-compatible Messages API (drop-in replacement for Anthropic clients)
- Optional gRPC inference API on a separate port
- PagedAttention for efficient KV cache management
- Continuous batching for high throughput
- Prefix caching for shared prompt prefixes
- Token streaming via Server-Sent Events and gRPC server streaming
- CUDA-accelerated inference via Candle framework
- Prometheus metrics for monitoring
- Full sampling options (top-k, top-p, min-p, temperature, penalties)
- Llama-family, Qwen2/Qwen2.5/Qwen3 (dense + MoE), and DeepSeek model support
- GGUF Quantization support for single-file model loading and CPU/GPU execution
- AWQ & GPTQ 4-bit weight quantization support (optimized GPU CUDA kernels & CPU fallback)

---

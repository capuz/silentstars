---
repo: "DA3M0/Cheetah"
name: "Cheetah"
description: "An ultra-lean local LLM inference engine. Native Safetensors support, dual CPU/Vulkan backends, and a modular operator ecosystem with custom Shader extensions. Built for Agents and edge computing."
readmeQualityOk: true
url: "https://github.com/DA3M0/Cheetah"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
topics: ["agentic-ai", "llm", "local-ai", "local-llm", "rust", "rust-cli", "safetensors", "api-gateway", "agent-backend", "llm-inference"]
stars: 66
forks: 5
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-30T11:12:03Z"
lastCommitAt: "2026-12-16T14:46:12Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 35
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/476d5542e4c6ebd622762c89d2db550914ae687ca55b002587a867cbb63077ce/DA3M0/Cheetah"
discussionCount: 2
---

# Cheetah

**Cheetah** is a local language-model CLI and OpenAI-compatible API gateway, written in Rust and C. It runs Safetensors decoder models with a self-describing prepared-model format and **Ant tiered memory** — real page-level VRAM/RAM/Disk control — across two independent backends.

| | |
|---|---|
| 🧠 **Ant tiered memory** | per-tensor VRAM/RAM/Disk residency acting on real pages — idle RSS scales with the plan on a 0.5B model: ~123 MB (16 MB/32 MB, nearly all disk) → ~0.6 GB (RAM-tier 512 MB) → ~1.0 GB full-resident — and climbs slowly to the inference peak from that baseline (vs 2.5 GB untiered) |
| 🚀 **native CPU backend** | mmap-backed BF16 weights, AVX2 SIMD kernels — up to 10 tok/s on Qwen2-0.5B; chunked prefill runs batched GEMMs (`CHEETAH_PREFILL_CHUNK`), an int8 KV cache by default (`CHEETAH_KV_Q8=0` restores bit-exact f32) cuts cache and prefix-snapshot memory ~4× and speeds attention up (measured: -16% prefill, +13% decode), an LRU KV-prefix cache skips re-prefilling shared history across turns, and serve warms the model up before binding |

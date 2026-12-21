---
repo: "localstack-ai/callosa"
name: "callosa"
description: "Locira companion app — Stream-interleaved subconscious memory proxy & CPU-only Neural Thalamus giving local LLMs a live inner voice"
readmeQualityOk: true
url: "https://github.com/localstack-ai/callosa"
language: "Rust"
languages: ["Rust", "Python", "HTML"]
languagePcts: [31, 28, 22]
topics: ["ai-agents", "gguf", "llama-cpp", "local-llm", "memory", "ollama", "onnx", "openai-proxy", "rust", "vllm"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-15T05:19:42Z"
lastCommitAt: "2026-12-21T19:51:53Z"
lastReleaseAt: "2026-12-21T15:28:47Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 19
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/1fe2f136ea8851dbef136a589e9ebd99fefbb87650b519dc7a9a55dc1a19ab7c/localstack-ai/callosa"
---

Real-time inner-voice proxy for local LLMs — runs 100% on CPU (0 GPU VRAM).<br />
  Companion app for <a href="https://github.com/localstack-ai/locira">Locira</a>.

## What It Does

- **Mid-thought inner voice:** Watches your local LLM's `<think>` stream and injects relevant saved memories *before* the model commits to a mistake.
- **CPU-only filter (0 GPU VRAM):** Uses a tiny `~18 ms` CPU filter (`174 MB` ONNX) plus an optional `610 MB` CPU sentence distiller — never touches GPU VRAM.
- **Breaks overthinking loops:** Spots when a model is spinning without progress and nudges it to wrap up.
- **Drop-in OpenAI proxy:** Point any agent or app at `http://127.0.0.1:8790/v1` — zero agent code changes.

## Screenshots

## Test Results

Tested live across `Qwen4-35B-A3B`, `Inkling-2-Mini`, and `Mistral-5-Nano` plus held-out CPU checks ([full report](https://github.com/localstack-ai/callosa/blob/HEAD/BENCHMARK.md)):

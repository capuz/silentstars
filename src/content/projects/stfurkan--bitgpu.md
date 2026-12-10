---
repo: "stfurkan/bitgpu"
name: "bitgpu"
description: "Fast WebGPU runtime for 1-bit and ternary LLMs in the browser. Zero runtime dependencies."
readmeQualityOk: true
url: "https://github.com/stfurkan/bitgpu"
language: "TypeScript"
languages: ["TypeScript", "WGSL"]
languagePcts: [51, 20]
topics: ["1-bit", "browser", "inference", "llm", "on-device-ai", "quantization", "webgpu", "ternary"]
stars: 30
forks: 3
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-03T20:11:25Z"
lastCommitAt: "2026-12-10T15:50:39Z"
lastReleaseAt: "2026-07-16T02:20:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 29
maintainers: ["stfurkan"]
openGraphImageUrl: "https://opengraph.githubassets.com/8d2a9044128d1df95a4557738425eed6f586c6d4bf4429a7c03feecbf5f338aa/stfurkan/bitgpu"
---

# bitgpu

A WebGPU runtime for 1-bit and ternary language models. It runs in the browser, on the
visitor's GPU, with no server and no runtime dependencies.

**[Try the demo](https://stfurkan.github.io/bitgpu/examples/chat.html)** ([source](https://github.com/stfurkan/bitgpu/blob/HEAD/examples/chat.html)):
pick a model, let the weights download once, and chat.

## Models

bitgpu runs PrismML's Bonsai models from their published GGUF files.

| Model | Weights | Download | Notes |
| --- | --- | --- | --- |
| Bonsai 1.7B, 4B, 8B | 1-bit | 0.24 / 0.57 / 1.2 GB | Qwen3 architecture |
| Bonsai 27B | 1-bit | 3.8 GB | Qwen3.5 hybrid (DeltaNet + attention); wants 16 GB of memory |
| Ternary-Bonsai-2 2B, 4B, 9B | ternary | 0.43 / 0.95 / 2.0 GB | Qwen3.5 hybrid, Hadamard-rotated weights; the 9B wants 16 GB |
| Ternary-Bonsai-2 27B, 2.5 27B | ternary | 5.9 / 6.0 GB | same architecture at 27B; checked against llama.cpp on NVIDIA T4 and L4 (15 and 20 tok/s), not yet run on Apple silicon; plan for 24 GB of memory |

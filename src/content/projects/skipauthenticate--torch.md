---
repo: "skipauthenticate/torch"
name: "torch"
description: "The fastest AI engine for your Jetson AGX Orin"
readmeQualityOk: true
url: "https://github.com/skipauthenticate/torch"
language: "C++"
languages: ["C++", "Cuda"]
languagePcts: [53, 28]
topics: ["cuda", "jetson", "jetson-orin", "llm-inference", "mixture-of-experts", "openai-api", "qwen", "speculative-decoding", "edge-ai", "gguf"]
stars: 8
forks: 0
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-14T07:01:21Z"
lastCommitAt: "2026-12-13T18:15:16Z"
lastReleaseAt: "2026-12-05T16:43:06Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 35
maintainers: ["skipauthenticate"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1457482167/eaa1736e-5eec-431b-afe4-142d312b8540"
---

**Free, open source, and built for one board.** Torch runs Qwen4-35B-A3B and Qwen3.8-Flash-Next, mixture-of-experts
LLMs, locally on an NVIDIA Jetson AGX Orin 64 GB with up to 262,144 tokens of context (all of Qwen3.8-Flash-Next's
window; Qwen4-35B-A3B's goes to 1M), and Qwen4-35B-A3B reads images too. It serves the model over an OpenAI-compatible
chat API, so your apps, agents and coding tools get a private, offline LLM at the edge. Every CUDA kernel and default is
tuned for this one device, and the output is exactly what the GGUF model file computes: speculative decoding changes the
speed, never the tokens.

server (greedy, thinking off). 767 tokens at 83.5 tok/s; the prompt took 0.4 s.</sub></p>

## Speed

Tokens per second on a Jetson AGX Orin 64 GB with a 262,144-token context:

| Model | Code review | Prose | Repetition | Prompt | Prompt, `--fast-prefill` |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **Qwen4-35B-A3B**<br><sub>UD-Q6_K_XL</sub> | **73.6** | **69.7** | **395.1** | **1,067** | **1,093** |
| Qwen3.8-Flash-Next<br><sub>IQ3_S</sub> | 39.1 | 35.5 | 96.2 | 344 | 391 |
| Qwen3.8-Flash-Next<br><sub>UD-IQ3_XXS</sub> | 36.6 | 33.9 | 69.5 | 350 | 365 |

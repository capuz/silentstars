---
repo: "midagedev/bloomery"
name: "bloomery"
description: "Hybrid GPU + CPU inference for mixture-of-experts models, written in Rust down to the CUDA kernels. A drop-in llama-server."
readmeQualityOk: true
url: "https://github.com/midagedev/bloomery"
language: "Rust"
languages: ["Rust"]
languagePcts: [87]
topics: ["cuda", "deepseek", "gguf", "glm", "inference", "llama-cpp", "llm", "moe", "qwen", "rust"]
stars: 87
forks: 11
openIssues: 88
closedIssues: 214
watchers: 0
contributors: 10
recentReleases: 10
createdAt: "2026-09-19T12:45:54Z"
lastCommitAt: "2026-12-22T12:55:24Z"
lastReleaseAt: "2026-10-09T09:08:41Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 36
maintainers: ["midagedev", "arkady-emelyanov"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1377146773/b8f76f4e-44bf-41ac-a749-86d8513f1bee"
discussionCount: 1
---

Drop-in <code>llama-server</code> (OpenAI &amp; Anthropic API), written in pure Rust from HTTP to CUDA and Metal kernels.

  &nbsp;|&nbsp;

---

## Quick Start

No CUDA toolkit and no Rust toolchain required. Leave placement flags unset — bloomery auto-sizes GPU, RAM, NVMe, and context for your machine.

**NVIDIA GPU (Linux x86-64 / WSL2 / DGX Spark):**

```sh
curl -fsSL https://raw.githubusercontent.com/midagedev/bloomery/main/tools/release/install.sh | sh

# Fast whole-card model (Qwen4-35B-A3B)
~/.local/bin/bloomery-serve --hf unsloth/Qwen4-35B-A3B-GGUF:UD-Q4_K_XL

# Larger-than-VRAM frontier MoE on 1 GPU + RAM (DeepSeek-V4.1-Flash, native 262K ctx)
~/.local/bin/bloomery-serve --hf midagedev/DeepSeek-V4.1-Flash-1214-GGUF:PyramidB --ctx 262144
```

**Apple Silicon Mac (Metal):**

```sh
brew install midagedev/tap/bloomery
bloomery-serve-metal --hf mlx-community/Qwen3.6-35B-A3B-4bit
```

**Connect Claude Code, coding agents, or any OpenAI client:**

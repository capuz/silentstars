---
repo: "thefullctx/bare-engine"
name: "bare-engine"
description: "Lightweight LLM inference engine for NVIDIA DGX Spark / GB10: one Rust binary, native sm_121a CUDA kernels, NVFP4, lossless speculative decoding, OpenAI + Anthropic APIs."
readmeQualityOk: true
url: "https://github.com/thefullctx/bare-engine"
homepage: "https://bareengine.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
topics: ["anthropic-api", "blackwell", "cuda", "dgx-spark", "gb10", "inference-engine", "llm", "llm-inference", "llm-serving", "local-llm"]
stars: 22
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-02T08:30:48Z"
lastCommitAt: "2026-12-29T18:01:23Z"
lastReleaseAt: "2026-12-20T21:16:01Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 54
maintainers: ["thefullctx"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1480443871/38bfe65e-af83-467c-aac7-67f251c2904b"
---

# BARE — Blackwell Accelerated Runtime Engine

  One Rust binary · native <code>sm_121a</code> CUDA kernels · no Python, PyTorch or Docker<br>

## Why BARE

- **Built for one chip.** Every kernel is written for GB10's Blackwell `sm_121a`: block-scaled NVFP4 and MXFP8 Tensor-Core math, with no cuBLAS and no generic fallbacks.
- **Fast without cutting corners.** On Qwen4-35B-A3B (`v0.9.5`, `--fp8-dense` + DFlash2, `temperature: 0`), BARE decodes at 164.8 tok/s on reasoning, 111.6 tok/s on code and 107.6 tok/s on guided JSON, and prefills cold prompts at 3,115 tok/s (2K) and 2,540 tok/s (128K). On Muse Glimmer 1.5 30B NVFP4 (`v0.10.0`), opt-in `FAST` mode with `flash_tree` Tensor Core attention and wide-tree `M=64`/`M=32` DFlash-2 verification peaks at 272.0 tok/s copy/edit, 184.1 tok/s JSON schema, 91.2 tok/s agentic Rust debug (`--nvfp4-kv`, `M=32`; 77.8 tok/s Rust edit on BF16 KV), 71.3 tok/s frozen prose (`+6.6%` vs paired `v0.9.5`), and 2,839 tok/s (2K) / 2,165 tok/s (32K) cold prefill, while `EXACT` matches the baseline bit-for-bit.

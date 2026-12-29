---
repo: "lulakien/qwen4-35b-a3b-2x3090"
name: "qwen4-35b-a3b-2x3090"
description: "Qwen4-35B-A3B (W4A16 from Qwen's official weights) on 2x RTX 3090 with vLLM TP2: opt-in sm_86 overlays, benchmarks, 262K/1M context, MTP and DFlash2 speculative decoding"
readmeQualityOk: true
url: "https://github.com/lulakien/qwen4-35b-a3b-2x3090"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 24
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-04T14:51:59Z"
lastCommitAt: "2026-12-29T17:40:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 66
undervaluedScore: 11
maintainers: ["lulakien"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ac94274d8da9c9bb85ce0ad7fa0c335bf32e1c9ff8ba42a135395aa811312de/lulakien/qwen4-35b-a3b-2x3090"
---

# Qwen4-35B-A3B on 2x RTX 3090: a vLLM recipe for consumer Ampere GPUs

Serve [`Qwen/Qwen4-35B-A3B`](https://huggingface.co/Qwen/Qwen4-35B-A3B) on **two RTX 3090s** with vLLM tensor
parallelism: 262K context (1M with an FP8 KV cache), PCIe only, no NVLink, no P2P, power-capped at 280 W.

Qwen's official checkpoints do not fit two 24 GB cards (BF16 needs ~73 GB on the GPUs, and sm_86 has no FP8 tensor
cores), so this recipe serves a **W4A16 build made from Qwen's own BF16 weights**: INT4 routed experts, everything
else unchanged (see [what precision you are running](#what-precision-you-are-running)). The pinned vLLM image runs
the model on sm_86 as is. This repo adds file overlays (mounted read-only over that image, nothing rebuilt) that make
it fast there, plus the launchers, the benchmark harness behind every number below, and the raw results.
**No model weights are included**; [`quant/`](https://github.com/lulakien/qwen4-35b-a3b-2x3090/blob/HEAD/quant/) rebuilds the checkpoint.

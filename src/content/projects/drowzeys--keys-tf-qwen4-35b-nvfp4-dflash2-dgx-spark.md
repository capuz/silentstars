---
repo: "drowzeys/keys-TF-Qwen4-35B-NVFP4-DFlash2-DGX-Spark"
name: "keys-TF-Qwen4-35B-NVFP4-DFlash2-DGX-Spark"
description: "Qwen4-35B-A3B (NVFP4) + RadixArk DFlash2 on one DGX Spark with the TensorFold native CUDA engine: patches, one-shot script, prebuilt binary, measured numbers"
readmeQualityOk: true
url: "https://github.com/drowzeys/keys-TF-Qwen4-35B-NVFP4-DFlash2-DGX-Spark"
language: "Shell"
languages: ["Shell", "Python"]
languagePcts: [63, 37]
stars: 13
forks: 0
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-12-04T06:01:05Z"
lastCommitAt: "2026-12-04T19:50:42Z"
lastReleaseAt: "2026-12-04T19:51:34Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 70
undervaluedScore: 6
maintainers: ["drowzeys"]
openGraphImageUrl: "https://opengraph.githubassets.com/5b312e1634619659c95af853bba8732e95a5e7aa292d12786e47b895d9f72ec6/drowzeys/keys-TF-Qwen4-35B-NVFP4-DFlash2-DGX-Spark"
---

# Qwen4-35B-A3B (NVFP4) + DFlash2 on one DGX Spark, with TensorFold

Serves [`RadixArk/Qwen4-35B-A3B-NVFP4`](https://huggingface.co/RadixArk/Qwen4-35B-A3B-NVFP4) on a single NVIDIA DGX
Spark (GB10, 128 GB) with the [TensorFold](https://github.com/ashhart/TensorFold) native CUDA engine and the
[`RadixArk/Qwen4-35B-A3B-Dflash2`](https://huggingface.co/RadixArk/Qwen4-35B-A3B-Dflash2) drafter, behind an
OpenAI-compatible API.

Upstream TensorFold (commit `c05d9ff3`) does not load this checkpoint: its Flash Next CUDA engine is built for one
shape (2560 wide, 48 layers) and has no DFlash2 drafter. This repository carries seven patches that add the 35B shape
as a build option, wire the DFlash2 drafter into that engine and speed up prompt processing, plus a prebuilt binary.

## Measured

One DGX Spark, driver 580.173, CUDA 13.0, 65,536-token context, prompt cache off, thinking on, started with
`scripts/serve.sh` and its defaults. 600 generated tokens per request, two passes, tok/s counted after the first
token. Measured 2026-12-04 on the v1.1 release binary.

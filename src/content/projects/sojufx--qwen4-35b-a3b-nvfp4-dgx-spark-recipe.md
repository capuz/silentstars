---
repo: "sojufx/Qwen4-35B-A3B-NVFP4-DGX-Spark-Recipe"
name: "Qwen4-35B-A3B-NVFP4-DGX-Spark-Recipe"
description: "Qwen4-35B-A3B NVFP4 + DFlash2 on one DGX Spark (GB10): 213 tok/s single, 578 tok/s at 4 (sparkDash, MXFP8 fast profile). SGLang day-0, 262K context, prefix caching."
readmeQualityOk: true
url: "https://github.com/sojufx/Qwen4-35B-A3B-NVFP4-DGX-Spark-Recipe"
language: "Python"
languages: ["Python"]
languagePcts: [93]
stars: 21
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-04T09:20:33Z"
lastCommitAt: "2026-12-09T17:10:09Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 9
maintainers: ["sojufx"]
openGraphImageUrl: "https://opengraph.githubassets.com/cac80a33ab2aa356efb518399d85a7fe9bf9858a9639a0168fed7e5b67ce48f8/sojufx/Qwen4-35B-A3B-NVFP4-DGX-Spark-Recipe"
---

# Qwen4-35B-A3B NVFP4 on One DGX Spark: 259 tok/s single, 685 tok/s at 4, with prefix caching

My production setup for [`RadixArk/Qwen4-35B-A3B-NVFP4`](https://huggingface.co/RadixArk/Qwen4-35B-A3B-NVFP4) on one
NVIDIA DGX Spark (GB10): SGLang's Qwen4 day-0 image with RadixArk's
[DFlash2 drafter](https://huggingface.co/RadixArk/Qwen4-35B-A3B-Dflash2), 262K context, 4 concurrent users, thinking, tool
calls and images, with prefix caching so agent turns reuse their history. No custom build: a pinned stock image, two downloads
and one launch script (which applies one one-line SGLang fix at start; see [Agent use](#agent-use)). `fastest` also
mounts a few patched SGLang files from [`patches/sglang/`](https://github.com/sojufx/Qwen4-35B-A3B-NVFP4-DGX-Spark-Recipe/blob/HEAD/patches/sglang) into the stock image.
Three profiles:
- `lossless`: RadixArk's checkpoint as published.
- `fast`: I convert its BF16 dense layers to MXFP8 (+10–16% decode, same scores on my eval).
- `fastest`: `fast` plus an MXFP8 output head and drafter MLP, with saved GB10 kernel tactics, plus a smaller draft
  vocabulary, a learned verify cutoff and two GB10 kernel tiles (+14–21% code, +15–33% prose over `fast`).

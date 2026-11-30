---
repo: "tjm8874/LeanSonic"
name: "LeanSonic"
description: "Lean 4-verified minimalist NVIDIA Blackwell LLM inference engine & zero-human-review autonomous optimization pipeline (Inkling-2 & Qwen3.8/4)"
readmeQualityOk: true
url: "https://github.com/tjm8874/LeanSonic"
language: "Rust"
languages: ["Rust", "Cuda"]
languagePcts: [54, 33]
stars: 5
forks: 0
openIssues: 3
closedIssues: 82
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-26T05:31:04Z"
lastCommitAt: "2026-11-30T19:28:26Z"
lastReleaseAt: "2026-11-27T23:47:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 63
maintainers: ["tjm8874", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/12b03bd7ee50c9adff007bffb55c04cf26b81894ef1dd1060c542afb17e0be55/tjm8874/LeanSonic"
---

# LeanSonic

**Lean 4-Verified Minimalist NVIDIA Blackwell Inference Engine & Zero-Human-Review Autonomous Optimization Pipeline** for next-generation Looped & Hybrid Linear/Sparse MoE LLMs (`Inkling-2-mini` → `Future Inkling-2-Flash??` and `Qwen3.8-Flash-Next` → `Future Qwen4`).

[English](https://github.com/tjm8874/LeanSonic/blob/HEAD/README.md) | **[日本語ドキュメント](https://github.com/tjm8874/LeanSonic/blob/HEAD/README.ja.md)**

---

## Why `LeanSonic`?

Conventional LLM inference engines struggle with two opposing failure modes:
1. **Unverified Manual Kernel Tuning**: Hand-written CUDA kernels routinely hit discrete hardware cliffs on NVIDIA Blackwell (`sm_120`)—such as crossing the `64 KiB → 100 KiB` Shared Memory carveout boundary (shrinking L1 from `64 KiB` to `28 KiB`), silent `union Smem` stage aliasing, register spills (`STACK > 0`), or `1-ULP` reduction tree mismatches that cascade across 48 looped layers.
2.

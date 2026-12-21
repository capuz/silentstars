---
repo: "QPhuGit/Strata-gfx906-Gemini"
name: "Strata-gfx906-Gemini"
description: "Strata engine for gfx906, optimized by Gemini Argon and Neon"
readmeQualityOk: true
url: "https://github.com/QPhuGit/Strata-gfx906-Gemini"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [44, 24]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 416
recentReleases: 0
createdAt: "2026-11-02T05:27:33Z"
lastCommitAt: "2026-12-21T14:17:33Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 80
undervaluedScore: 42
maintainers: ["Niko1221", "QPhuGit"]
openGraphImageUrl: "https://opengraph.githubassets.com/6196bda96e9b51932274fd6897516f137e83061a2326742ece974dd8f5ff0d59/QPhuGit/Strata-gfx906-Gemini"
fundingLinks: ["GITHUB:https://github.com/Niko1221", "BUY_ME_A_COFFEE:https://buymeacoffee.com/strataengine"]
---

> This fork extends upstream **Strata v0.2.36.1** (`strata 0.1.88`, `strata-nemochonk 0.1.88`, `strata-inkling 0.1.83`) with general AMD HIP & `gfx906` (Radeon Pro VII / Radeon VII / Instinct MI50 16 GB & 32 GB / MI60) Wave64 DLOPS (`v_dot4_i32_i8`, `v_dot2_f32_f16`, `v_fma_mix_f32`, `v_perm_b32`, GFX9 DPP + `ds_swizzle_b32`), unified `librocblas` Tensile FP16 prefill (`Qwen3.8` & `Qwen4`), `qsa_prompt_attn_gfx906`, `DFlash 2` / `DMTP-5` Wave64 speculative decoding, and NUMA-aware AVX2 host optimizations — **with zero 16 GB / MI50 hardcoding, automatic GPU/ISA rollback, 100% Bitwise-Exact defaults where applicable, and opt-in `STRATA_G906_FAST_RO=1`**.

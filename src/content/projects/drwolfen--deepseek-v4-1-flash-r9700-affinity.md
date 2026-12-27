---
repo: "drwolfen/deepseek-v4.1-flash-r9700-affinity"
name: "deepseek-v4.1-flash-r9700-affinity"
description: "DeepSeek-V4.1-Flash (1214/1017) on dual AMD R9700 (gfx1201, ROCm 10.1): 19-crate Rust engine + HIP C ABI, zero-VRAM GPU ViT, DSpark + Engram THP, Elastic VRAM, selective MXFP4, 594k warm pp2"
readmeQualityOk: true
url: "https://github.com/drwolfen/deepseek-v4.1-flash-r9700-affinity"
homepage: "https://github.com/drwolfen/deepseek-v4.1-flash-r9700-affinity/releases/latest"
language: "HIP"
languages: ["HIP", "Rust"]
languagePcts: [54, 30]
topics: ["amd", "avx", "deepseek", "gfx1201", "hip", "llm-inference", "moe", "rdna4", "rocm", "speculative-decoding"]
stars: 10
forks: 2
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-10-17T14:58:48Z"
lastCommitAt: "2026-12-27T18:24:39Z"
lastReleaseAt: "2026-11-16T21:21:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 56
maintainers: ["drwolfen"]
openGraphImageUrl: "https://opengraph.githubassets.com/5e6e9d648c4d231ce61156b0906beeafb8d273d7dbcf5614a13754a2545c961a/drwolfen/deepseek-v4.1-flash-r9700-affinity"
---

# deepseek-v4.1-flash-r9700-affinity

> **Important**
>
> **Project Milestone Reached (`v6.18.0` Holistic Radiance Cross-Port, `9.2×–9.7×` Startup, Arrival-Fused Router & `70.02 tok/s` Peak):** Starting in `v6.10.0`, the engine hit the physical full-duplex ceiling of dual **PCIe 3.0 x16** slots (**28.7 GT/s**). **`v6.18.0`** (`582a0a9`, `96/96` CPUs at **`performance`** governor, `0` `hipError`) ports verified wins from **Ling32 Radiance `v3.0–v3.5`** and **NemoChonk Radiance `v1.0–v2.4`**: chunked `<=16`-core `Barrier` `HostExpertPool` & `aff-engram` startup (**cold boot `80.38 → 56.45 s` `-29.8%` on `1214-q2`, `111.18 → 61.12 s` `-45.0%` on `mxfp4mix`**, `pop 2.74–3.09 s`), Docker `--security-opt seccomp=unconfined` NUMA `mbind` fix, single-launch arrival-fused `router_bf16_fused_topk_kernel` (`live in [2..16]` default, `lds=4 B`, `0` spills), `AFF_OVERLAP_SHEXP=0`, atomic `aff-pcache` `index.bin.bak` durability, `--gpu-headroom-mib 192` (**`+62` experts `q2` `3,725→3,787`, `+57` `mix` `3,500→3,557`**), and OpenAI `thinking_token_budget` / `dry_multiplier` / DRY prompt+tool protection / unclosed-think JSON recovery.

---
repo: "hslion111/qwen4-35b-8gb-vram-tuning"
name: "qwen4-35b-8gb-vram-tuning"
description: "8GB VRAM Laptop (RTX 4060 + 7945HX) Qwen4-35B-A3B UD-IQ4_XS heterogeneous inference tuning, 256K benchmarks & production acceptance"
originalDescription: "8GB VRAM Laptop (RTX 4060 + 7945HX) Qwen4-35B-A3B UD-IQ4_XS heterogeneous inference tuning, 256K benchmarks & production acceptance"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/hslion111/qwen4-35b-8gb-vram-tuning"
language: "Python"
languages: ["Python"]
languagePcts: [79]
topics: ["8gb-vram", "benchmark", "inference-optimization", "llama-cpp", "local-llm", "moe", "qwen4", "rtx-4060"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-12-08T06:54:07Z"
lastCommitAt: "2026-12-17T11:25:24Z"
lastReleaseAt: "2026-12-17T11:21:12Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 28
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/d2a573fa75ceff13de13da1ad3e4d172f24c410de9e7f622fe6500c0dec2081b/hslion111/qwen4-35b-8gb-vram-tuning"
---

**Chinese** | [English](https://github.com/hslion111/qwen4-35b-8gb-vram-tuning/blob/HEAD/README_EN.md)

# Running Qwen4-35B-A3B on an 8GB VRAM Laptop: 16.6 → 119.95 tok/s, 126K, then to 1M

`RTX 4060 Laptop (8GB)` · `Ryzen 9 7945HX` · `64GB DDR5-5600` · `Windows 11 MSHybrid`

v1.65 still starts from the original speedup line. Strata pushed Decode from `16.6` to `119.95 tok/s`; switching 12/17 to Basalt was testing a second engine on the same GSQ weights. Strata kept the 16K peak, Basalt reached `112.40` at 126K, and extended the context further to 1M.

- Strata's final results: 16K `119.95`, 126K `110.70`, Code `99.45`, 512K `82.0 tok/s`.
- Basalt + DFlash 2 + NVFP4 KV: 126K `112.40`, regular code two-request average `106.40`; 256K / 512K / 1M are `99.5 / 84.0 / 69.0`.
- 1M single-needle NIAH hit, but time to first token is `645.19` seconds, RAM usage reaches `30.73 GiB`. Suited to reading long material in one go, not as a daily interactive window.
- `119.95 / 110.70` were measured while 2MB huge pages were active. After `lp=False`, the GSQ re-tests dropped to `101.75 / 92.10 / 91.25`.

---

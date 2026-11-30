---
repo: "LianHe-BI/dual-mi50-strata-x99"
name: "dual-mi50-strata-x99"
description: "¥2,500 dual-socket AMD MI50 (16GB, gfx906) + X99 full-stack reproduction package and step-by-step guide: running Qwen3.8-Flash-Next 256K on Niko1221/Strata v0.2.18, with single-client peak 71.4/89.3 tok/s, two-user aggregate 81.5 tok/s, 40K prefill 1150 tok/s, and 243K direct NVMe reload in 2.65s."
originalDescription: "¥2,500 双路 AMD MI50 (16GB, gfx906) + X99 全栈复现包与手把手指南：基于 Niko1221/Strata v0.2.18 运行 Qwen3.8-Flash-Next 256K，单客峰值 71.4/89.3 tok/s、双人聚合 81.5 tok/s、40K 预填充 1150 tok/s、243K 直通 NVMe 回载 2.65s。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/LianHe-BI/dual-mi50-strata-x99"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [40, 32]
topics: ["amd-gpu", "gfx906", "inference", "local-llm", "mi50", "qwen", "rocm", "strata", "x99", "strata-engine"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-11-28T16:13:43Z"
lastCommitAt: "2026-11-30T12:37:35Z"
lastReleaseAt: "2026-11-30T12:37:44Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 23
maintainers: ["LianHe-BI"]
openGraphImageUrl: "https://opengraph.githubassets.com/0d02ca52d783e99e54fb01ee2d4fb5abcf36ebf6ec485d2ca6b0fb6e5a2b14d6/LianHe-BI/dual-mi50-strata-x99"
---

# Dual MI50 (gfx906) + X99 Inference Service Complete Reproduction Package

Based on the upstream open-source inference engine **[Niko1221/Strata](https://github.com/Niko1221/Strata)** (pinned to stable release `v0.2.18` / commit `6e38f588a`), this package targets **fresh installs of Ubuntu 24.04 LTS on hosts with dual AMD Instinct MI50 16GB (gfx906) cards**. It provides a complete reproduction environment and measured phase baselines, covering: BIOS and host initialization, a power and fan guard daemon, a ROCm 7.14 container, a full source build with all 20 commit patches, dual-profile operational switching to the New API gateway, a zombie-proof transparent proxy, and a read-only monitoring dashboard.

---

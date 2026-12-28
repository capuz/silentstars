---
repo: "a775828b-dot/xflare"
name: "xflare"
description: "XFlare: Pure-Rust static-graph CPU/GPU/NVMe hybrid MoE inference engine (Ignition + Helios)"
readmeQualityOk: true
url: "https://github.com/a775828b-dot/xflare"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [55, 35]
stars: 11
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 9
createdAt: "2026-12-04T17:24:19Z"
lastCommitAt: "2026-12-28T13:43:30Z"
lastReleaseAt: "2026-12-28T13:51:10Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 53
maintainers: ["xuyang", "a775828b-dot", "alin899992"]
openGraphImageUrl: "https://opengraph.githubassets.com/f60bcf286f7ba96a2e057303b67273e4f4393b58df4d810f56a961c0dd18384f/a775828b-dot/xflare"
---

# XFlare

[架构设计](https://github.com/a775828b-dot/xflare/blob/HEAD/docs/architecture.md) · [混合推理方法论](https://github.com/a775828b-dot/xflare/blob/HEAD/docs/HYBRID_MOE_METHODOLOGY.md) · [DS4.1 多卡测速报告](https://github.com/a775828b-dot/xflare/blob/HEAD/docs/DS41_TP1_TP2_TP4_BENCHMARK_REPORT.md) · [4+4 线上踩坑与网关总结](https://github.com/a775828b-dot/xflare/blob/HEAD/docs/DS41_4X2_PRODUCTION_LESSONS.md) · [GLM-5.3 部署指南](https://github.com/a775828b-dot/xflare/blob/HEAD/docs/glm53-deployment.md) · [计划总表](https://github.com/a775828b-dot/xflare/blob/HEAD/docs/PLAN.md) · [开发交接](https://github.com/a775828b-dot/xflare/blob/HEAD/docs/HANDOVER.md)

**XFlare** 是面向单卡（`TP1`）与多卡（`TP2 / TP4`）Blackwell GPU + 多路 NUMA DDR5 + NVMe 的**模型无关通用多精度混合 MoE 推理引擎**，基于 [NVIDIA/hyperflare-inference](https://github.com/NVIDIA/hyperflare-inference) 与 [local-inference-lab/hyperflare-recipes](https://github.com/local-inference-lab/hyperflare-recipes)，采用「编译期 Python `Ignition` 静态 CUDA Graph 导出 + 运行期 100% 纯 Rust `Helios` + `xflare-cpu`」双阶段架构。

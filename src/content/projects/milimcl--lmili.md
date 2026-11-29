---
repo: "MiliMCL/LMili"
name: "LMili"
description: "LMili is a high-performance, high-concurrency Minecraft server core that explores parallel ticking, virtualized threads, and intelligent scheduling to go beyond traditional multithreaded architectures and fully utilize modern multi-core CPUs."
originalDescription: "LMili — 高性能、高并发的 Minecraft 服务端核心，探索并行 Tick、虚拟化线程与智能调度，突破传统多线程架构限制，充分利用现代多核 CPU。  LMili — A high-performance Minecraft server core exploring parallel ticking, virtualized threads, and intelligent scheduling to push beyond traditional concurrency architectures."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/MiliMCL/LMili"
homepage: "https://lmili.xucy.ltd"
language: "Java"
languages: ["Java"]
languagePcts: [100]
stars: 8
forks: 0
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-13T04:00:19Z"
lastCommitAt: "2026-11-29T12:26:16Z"
lastReleaseAt: "2026-08-23T09:10:40Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 81
undervaluedScore: 31
maintainers: ["xucy10", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6ec428f029a8c2dc251383d0b0128898c026dd748355840177d8007d6f0dca80/MiliMCL/LMili"
fundingLinks: ["CUSTOM:https://afdian.com/a/Luminol"]
---

---

## Project Overview

LMili is a Minecraft server core built on a **Paper → Folia** fork chain. The project aims to be a **pure Folia**: it does not introduce redstone automation or mechanic changes, nor client protocol modifications. Instead, it focuses on providing **more APIs, stability fixes, and bug fixes**, along with general performance optimizations, on top of Folia's regional multithreaded scheduling model.

**It offers two switchable product identities** (`experiment.region_tick_pool.chunk-parallel-mode`):

| Mode | Identity | Suited for |
|------|------|------|
| `serial` | A Folia variant that uses fewer threads (tick semantics within a region match vanilla) | Redstone / technical servers / servers that heavily depend on plugin timing |
| `parallel` (default) | A new server where chunks within a region tick in parallel | Large survival servers with high-density overworlds |

Behavioral contracts are described in the [Fidelity Matrix](https://github.com/MiliMCL/LMili/blob/HEAD/docs/FIDELITY_MATRIX.md), and performance validation methods are described in the [Benchmark Methodology](https://github.com/MiliMCL/LMili/blob/HEAD/docs/BENCHMARK_METHODOLOGY.md).

---
repo: "ivanfioravanti/voxel-art-benchmark"
name: "voxel-art-benchmark"
description: "Open-ended, configurable N-World Voxel Art Benchmark (up to 24 worlds & parallel agents) for AI coding agents — inspired by the viral Voxel Pagoda prompt."
readmeQualityOk: true
url: "https://github.com/ivanfioravanti/voxel-art-benchmark"
language: "Python"
languages: ["Python", "HTML", "JavaScript"]
languagePcts: [49, 26, 25]
topics: ["ai-agents", "benchmark", "coding-agents", "llm-benchmark", "threejs", "voxel", "webgl"]
stars: 55
forks: 9
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-12-04T17:14:38Z"
lastCommitAt: "2026-12-24T12:36:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 23
maintainers: ["ivanfioravanti"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ceb048ae7e2cf0b7da8c2ee7dc26c2377919d30c7771f375b2d4c29fc26657e/ivanfioravanti/voxel-art-benchmark"
---

# Voxel Art Benchmark (24 Worlds · Default 4 Concurrent Creations)

An open-ended visual, spatial, parallel-throughput, and autonomous-execution benchmark for AI coding agents — inspired by the viral *Voxel Pagoda* prompt.

Originally launched with 8 worlds, the benchmark now defaults to **all 24 worlds built with 4 concurrent creations** (`--worlds 24 --parallel 4`) and scales cleanly to **any `--worlds N` (1–24 in [`worlds.json`](https://github.com/ivanfioravanti/voxel-art-benchmark/blob/HEAD/worlds.json)) and `--parallel K` concurrency (1–24)** — while keeping the original 8 worlds intact as Tier 1 for apples-to-apples comparisons with earlier runs.

## Live Mission Control & 3D World Previews

https://github.com/user-attachments/assets/85538b2f-770f-4cf8-b5a3-097f439f63bf

*Live Mission Control Web UI (`./start.sh`) running up to 24 parallel coding agents per session (and up to 12 concurrent sessions) with real-time decode & prefill `tok/s`, TTFT, sparkline, KV-cache hit rate, Pause/Resume, live concurrency scaling, and instant 3D previews.*

| Botanical Conservatory (`10`) | Steampunk Clocktower (`18`) | Grand Observatory Library (`21`) |
|---|---|---|
|  |  |  |

---

---
repo: "artificial-intelligence-edge/PineWASM"
name: "PineWASM"
description: "An independent Rust compiler for Pine Script® v6 source, targeting WebAssembly. Try the compiler in AI Edge Studio."
readmeQualityOk: true
url: "https://github.com/artificial-intelligence-edge/PineWASM"
homepage: "https://optimizer.ai-edge.io/studio"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 124
forks: 39
openIssues: 0
closedIssues: 9
watchers: 5
contributors: 1
recentReleases: 10
createdAt: "2026-11-24T12:50:22Z"
lastCommitAt: "2026-12-27T10:37:18Z"
lastReleaseAt: "2026-12-10T00:01:57Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 38
maintainers: ["jdehorty"]
openGraphImageUrl: "https://opengraph.githubassets.com/e4cff4c3879e9b1828ea79734e5f3e9222fcd4789fd43455d28a9fbcb05515d9/artificial-intelligence-edge/PineWASM"
---

with feature coverage listed in the coverage matrix, targeting WebAssembly.</p>

[**Try in AI Edge Studio**][studio] · [**Run a Local Example**](#quickstart) · [**Benchmarks**](#performance) · [**Language coverage**][coverage-url]

## Overview

Unlike other projects that translate Pine Script® into other programming languages, PineWASM
compiles it directly to low-level targets: its own bytecode and, for eligible scripts, standalone
WebAssembly. Scripts keep the elegance of Pine Script® and run at close to native speed, even
in the browser. That speed opens the door to ML-driven backtesting and other high-throughput
workloads.

In our [benchmarks](#performance), PineWASM ran up to this much faster than alternative projects:

| Baseline | PineWASM Speedup |
| --- | ---: |
| PineTS 0.13.1 | **18.5×** |
| PineForge v1.10.0 | **15.4×** |
| PyneCore 6.12.1 | **23.6×** |

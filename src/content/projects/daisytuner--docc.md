---
repo: "daisytuner/docc"
name: "docc"
description: "Daisytuner Optimizing Compiler Collection (docc)"
readmeQualityOk: true
url: "https://github.com/daisytuner/docc"
homepage: "https://daisytuner.com"
language: "C++"
languages: ["C++"]
languagePcts: [80]
topics: ["compiler", "mlir", "python", "cuda", "openmp", "linux", "macos"]
stars: 29
forks: 10
openIssues: 8
closedIssues: 4
watchers: 0
contributors: 8
recentReleases: 2
createdAt: "2025-03-13T01:07:26Z"
lastCommitAt: "2026-12-16T08:12:19Z"
lastReleaseAt: "2026-11-13T16:49:06Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 63
maintainers: ["Atrisan", "lukastruemper", "Moehre2"]
openGraphImageUrl: "https://opengraph.githubassets.com/08fedd05660f80970de2d6793a44e737607760e7b01d31316d279aaeb529144b/daisytuner/docc"
---

The Daisytuner Optimizing Compiler Collection (docc) implements an intermediate representation as well as frontends, drivers, and code generation for translation and optimization of various programming languages to multiple targets.

The core of the project is stateful dataflow multigraphs (SDFG), implemented in the `sdfg` module.
It contains the definition of the intermediate representation as well as numerous passes and analyses.
For instance, docc comes with support for auto-parallelization using data-centric and polyhedral analysis.

SDFGs can be generated from C/C++ (via LLVM), Python (JIT), and PyTorch (`torch.compile`) frontends.
Targets such as Generic, [OpenMP](https://www.openmp.org/), [CUDA](https://developer.nvidia.com/cuda/toolkit), and [ROCm](https://rocmdocs.amd.com/en/latest/) are implemented in `opt`.

Furthermore, the repository contains runtime libraries for code instrumentation (performance counters and data capturing).

The full documentation is available at [docs.daisytuner.com/docc](https://docs.daisytuner.com/docc).

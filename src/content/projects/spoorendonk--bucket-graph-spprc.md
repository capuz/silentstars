---
repo: "spoorendonk/bucket-graph-spprc"
name: "bucket-graph-spprc"
description: "Header-only C++ bucket graph labeling for the SPPRC — the pricing subproblem in vehicle routing column generation"
readmeQualityOk: true
url: "https://github.com/spoorendonk/bucket-graph-spprc"
homepage: "https://spoorendonk.dk/bucket-graph-spprc/"
language: "C++"
languages: ["C++", "Shell"]
languagePcts: [71, 20]
topics: ["column-generation", "labeling-algorithm", "operations-research", "optimization", "shortest-path", "spprc", "vehicle-routing", "vrp", "pricing-problem", "branch-and-price"]
stars: 31
forks: 5
openIssues: 10
closedIssues: 134
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-03-04T14:10:10Z"
lastCommitAt: "2026-12-01T09:00:46Z"
lastReleaseAt: "2026-11-11T13:19:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 55
maintainers: ["spoorendonk"]
openGraphImageUrl: "https://opengraph.githubassets.com/efbdc732072f36e3517e42fe05faecb54f62fccf792a21dd3c28c60aece33a61/spoorendonk/bucket-graph-spprc"
---

# bucket-graph-spprc

Header-only C++ template library implementing the bucket graph labeling algorithm for the Shortest Path Problem with Resource Constraints (SPPRC) and vehicle routing variants. Based on [Sadykov, Uchoa & Pessoa (2021)](https://doi.org/10.1287/trsc.2020.0985) with extensions from [Sadykov et al. (2026)](https://inria.hal.science/hal-05486295v2).

## Key Features

- **Generic Resource concept** — 7-function compile-time interface
- **6 built-in resources** — Standard (time/capacity), Side (a view's non-main resources), NgPath, R1C (rank-1 cuts), CumulativeCost, PickupDelivery
- **Mono and bidirectional labeling** with across-arc concatenation
- **Multi-stage pricing** — Heuristic1 → Heuristic2 → Exact, one stage per `solve()`; enumeration of all paths within a gap on request
- **Bucket fixing and arc elimination** with completion-bound pruning
- **SoA label storage** with SIMD-accelerated dominance checks
- **2D bucketing** for problems with two main resources

## Quick Start

Requires a C++23 compiler (GCC 14+ or Clang 18+) and CMake 3.25+; the CLI, tests and examples
also need `<print>` (libstdc++ 14+ or libc++ 17+).

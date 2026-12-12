---
repo: "ThomasGhione/HydraY"
name: "HydraY"
description: "a strong NNUE chess engine written in C++"
readmeQualityOk: true
url: "https://github.com/ThomasGhione/HydraY"
language: "C++"
languages: ["C++"]
languagePcts: [41]
topics: ["chess-engine", "nnue"]
stars: 21
forks: 1
openIssues: 0
closedIssues: 6
watchers: 2
contributors: 7
recentReleases: 1
createdAt: "2022-11-16T18:01:59Z"
lastCommitAt: "2026-12-12T21:24:32Z"
lastReleaseAt: "2026-12-12T21:17:11Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 65
maintainers: ["ThomasGhione", "andre6226"]
openGraphImageUrl: "https://opengraph.githubassets.com/df0b9d6536801cd99008ca730ef848158b0947bfbc304d496627b518a6cfc3cc/ThomasGhione/HydraY"
discussionCount: 0
---

# HydraY Chess Engine

HydraY is a C++23 UCI chess engine with NNUE evaluation, for GUIs, bots, and
automated testing.

It is built around bitboards with PEXT-indexed sliding-piece attacks, an
iterative deepening alpha-beta/PVS search with Lazy SMP parallelism, a
cache-friendly transposition table, Syzygy tablebase probing, and a neural
network evaluator (HalfKA king-bucketed, dual-perspective, embedded in the
binary). The handcrafted evaluator was removed in 2.0.0 - evaluation strength
now improves by training better nets, not by editing C++. Development and
testing happen mainly on Linux/WSL; `make release` also cross-compiles the
Windows binaries.

## Binaries

Releases carry static binaries for Linux and Windows, with the net embedded.
Pick the first line that describes your CPU:

| Build | CPU | Speed |
|---|---|---|
| `x86-64-v3-vnni` | AVX-VNNI: Intel 12th gen and later, AMD Zen 5 | 1.11 |
| `x86-64-v3` | AVX2 + BMI2: Intel Haswell and later, AMD Zen 3 and Zen 4 | 1.00 |
| `x86-64-v3-nobmi2` | AVX2: AMD Zen 1 and Zen 2, whose PEXT is very slow | 0.89 |
| `x86-64-v2` | SSE4.2 + POPCNT, for older CPUs | 0.16 |

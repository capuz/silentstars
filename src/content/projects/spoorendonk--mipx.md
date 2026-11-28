---
repo: "spoorendonk/mipx"
name: "mipx"
description: "A from-scratch branch-and-cut MIP solver in C++ with Python bindings (early development)"
readmeQualityOk: true
url: "https://github.com/spoorendonk/mipx"
language: "C++"
languages: ["C++"]
languagePcts: [82]
topics: ["branch-and-cut", "linear-programming", "mip-solver", "mixed-integer-programming", "optimization", "branch-and-bound", "cutting-planes", "interior-point", "operations-research", "pdlp"]
stars: 6
forks: 1
openIssues: 45
closedIssues: 312
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-23T11:18:26Z"
lastCommitAt: "2026-11-28T12:11:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 97
undervaluedScore: 66
maintainers: ["spoorendonk"]
openGraphImageUrl: "https://opengraph.githubassets.com/8b38648ff802e147ba26c4ec8cbc8878014962fe94c816e93231de5228922f0c/spoorendonk/mipx"
---

# mipx

A branch-and-cut MIP solver built from scratch in C++ with Python bindings.

> **Work in progress.** This project is under active development.
> Built entirely with [Claude Code](https://docs.anthropic.com/en/docs/claude-code).

## Performance

On Netlib LP instances, mipx is roughly 2-5x slower than HiGHS on medium problems and 10-40x on the hardest ones. On easy MIPLIB MIPs, it's typically 2-8x slower.

## Features

| Component | Description |
|-----------|-------------|
| **Dual simplex** | Devex pricing, bound-flipping ratio test, Forrest-Tomlin LU, SIMD kernels |
| **Barrier** | Interior-point with CPU and GPU (cuDSS) backends |
| **PDLP** | First-order primal-dual method with CPU and CUDA paths |
| **Branch-and-bound** | Best-first, depth-first, best-estimate node selection, reliability branching with pseudocosts |
| **Cutting planes** | Gomory MIR, cover, clique, zero-half, implied bound, mixing cuts |
| **Presolve** | Variable fixing, singleton elimination, dual fixing, coefficient tightening, bounds propagation |
| **Heuristics** | Rounding, diving, feasibility pump, RINS, RENS, local branching |

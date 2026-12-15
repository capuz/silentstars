---
repo: "milanofthe/rslab"
name: "rslab"
description: "Rust Sparse Linear Algebra Backend. type-agnostic, embeddable, no native dependencies"
readmeQualityOk: true
url: "https://github.com/milanofthe/rslab"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["ldl-factorization", "linear-algebra", "lu-factorization", "sparse-linear-solver", "sparse-matrix", "klu-algorithm", "gmres", "h-matrix"]
stars: 16
forks: 4
openIssues: 24
closedIssues: 56
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-06-28T15:02:10Z"
lastCommitAt: "2026-12-15T16:58:34Z"
lastReleaseAt: "2026-08-01T13:42:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 45
maintainers: ["milanofthe"]
openGraphImageUrl: "https://opengraph.githubassets.com/d5a5e4f64c577785bba6c6bbea70cbb71f3f586c2736ac3c89192670ae74b422/milanofthe/rslab"
---

# RSLAB

A sparse direct solver for real and complex matrices in pure Rust: no BLAS,
LAPACK or MKL. Three paths:

- **LDL^T** (Bunch-Kaufman) for symmetric and complex-symmetric matrices,
- **LU** (threshold pivoting) for general unsymmetric matrices,
- **KLU** (block triangular form, per-block Gilbert-Peierls LU) for
  circuit-shaped matrices, with a numeric-only refactor for sweeps.

An automatic path over them factors one pattern for many value sets (Newton
loops, sweeps) in the path its predicted work calls for, refactoring in place.

The five-point Laplacian on a 4 by 4 Dirichlet grid has 64 nonzeros.
The grids show the elimination order for each LDL^T factorization.
Blue squares mark the 40 original positions in the lower triangle, including
the diagonal. Approximate minimum degree (AMD) ordering reduces the fill
in L from 27 to 18 entries (amber circles).

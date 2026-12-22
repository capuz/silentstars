---
repo: "tensor4all/colmat-rs"
name: "colmat-rs"
description: "colmat: dense and sparse linear algebra in Rust for scientific and HPC work (derived from faer)"
readmeQualityOk: true
url: "https://github.com/tensor4all/colmat-rs"
homepage: "http://tensor4all.org/colmat-rs/"
language: "Rust"
languages: ["Rust", "C"]
languagePcts: [76, 22]
stars: 6
forks: 4
openIssues: 15
closedIssues: 268
watchers: 0
contributors: 45
recentReleases: 1
createdAt: "2026-11-12T11:56:12Z"
lastCommitAt: "2026-12-22T08:53:01Z"
lastReleaseAt: "2026-11-17T10:46:07Z"
status: "newborn"
tags: ["hidden_gem", "funded"]
healthScore: 98
undervaluedScore: 71
maintainers: ["shinaoka", "agent-swarm-shinaoka[bot]", "chenningyuan"]
openGraphImageUrl: "https://opengraph.githubassets.com/d30e36306536066a5968e9b2cdd30d89dd7cacb00f4e31c966b1559332b53ac0/tensor4all/colmat-rs"
fundingLinks: ["GITHUB:https://github.com/sarah-quinones"]
---

`colmat` is a pure-Rust dense and sparse linear algebra library for scientific and HPC work. It
began as the linear algebra backend of [tenferro](https://github.com/tensor4all/tenferro-rs) and the
other [tensor4all](https://github.com/tensor4all) libraries, and is now developed as a
general-purpose library.

Our goal is not to beat vendor LAPACK, but to build an equally performant linear algebra library
with precise thread control. The BLAS/LAPACK interface is old and essentially Fortran: no function
takes a thread team as an argument, and thread control lives outside the standard, in global or
per-thread settings of each vendor library. Scientific applications already have their own
scheduler (MPI ranks, then parallel tasks inside a rank), so they need nested parallelism: an
outer loop and the linear algebra it calls must share the same cores without oversubscription.
This is one real benefit of rebuilding the ecosystem in a modern language like Rust.

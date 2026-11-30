---
repo: "tensor4all/tensor4all-rs"
name: "tensor4all-rs"
description: "Rust port of tensor4all tensor network ecosystem with C-API"
readmeQualityOk: true
url: "https://github.com/tensor4all/tensor4all-rs"
homepage: "https://tensor4all.org/tensor4all-rs/"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
stars: 34
forks: 11
openIssues: 42
closedIssues: 616
watchers: 0
contributors: 23
recentReleases: 1
createdAt: "2026-01-02T00:06:29Z"
lastCommitAt: "2026-11-30T15:19:45Z"
lastReleaseAt: "2026-11-08T00:26:38Z"
status: "thriving"
tags: []
healthScore: 99
undervaluedScore: 61
maintainers: ["maxsroda", "shinaoka", "lingrui96"]
openGraphImageUrl: "https://opengraph.githubassets.com/fd64a85cd2c5d28ca9edf10823acbf4283339973a8757e2efccac712fd4f0977/tensor4all/tensor4all-rs"
---

# tensor4all-rs

A Rust implementation of tensor networks: TCI, Quantics Tensor Train, and Tree Tensor Networks.

Related project: [tenferro-rs](https://github.com/tensor4all/tenferro-rs) provides tensor backend components used by tensor4all-rs.

## Features

- **ITensors.jl-like dynamic tensors**: Flexible `Index` system with dynamic-rank `Tensor`
- **Tensor Cross Interpolation**: TCI2 primary algorithm plus legacy TCI1 compatibility for efficient high-dimensional function approximation
- **Quantics Tensor Train**: Binary encoding of continuous variables with transformation operators
- **Tree Tensor Networks**: Arbitrary topology with canonicalization, truncation, and naive, zip-up, fit, and SRC contraction
- **Experimental CUDA contraction**: Explicit upload, dense TreeTN full contraction, and download on one GPU
- **Partitioned TreeTNs**: Eagerly masked subdomains, volume-budgeted adaptive patching, reconstruction with a fixed global L2 tolerance, and level-coupled merge-refine QFT scheduling
- **C API**: Minimal Julia-facing FFI surface for indices, structured tensors, TreeTN, and quantics materialization

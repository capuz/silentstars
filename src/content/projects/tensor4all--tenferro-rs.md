---
repo: "tensor4all/tenferro-rs"
name: "tenferro-rs"
description: "A Rust-native tensor & autodiff stack for scientific computing"
readmeQualityOk: true
url: "https://github.com/tensor4all/tenferro-rs"
homepage: "http://tensor4all.org/tenferro-rs/"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
stars: 95
forks: 12
openIssues: 32
closedIssues: 1654
watchers: 0
contributors: 22
recentReleases: 6
createdAt: "2026-02-12T21:52:03Z"
lastCommitAt: "2026-12-21T13:43:02Z"
lastReleaseAt: "2026-11-19T01:01:43Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 99
undervaluedScore: 50
maintainers: ["agent-swarm-shinaoka[bot]", "shinaoka", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c5c3e88f2aa12b50fae3e306dafb4d234da8e744c29cf882cd9e5469de077edb/tensor4all/tenferro-rs"
---

# tenferro-rs

> **[Where tenferro-rs fits in the tensor4all Rust stack →](https://tensor4all.org/tensor4all-meta/stack/)**
> The layer map, from the tensor-network frontends above this crate down to the
> numerical providers below it.

**A Rust-native tensor computation stack with opt-in autodiff for scientific workloads.**

tenferro-rs provides typed and dynamic dense tensors, explicit backend
dispatch, linear algebra, einsum, FFT, and extensible automatic differentiation
native to Rust. Use it as an ordinary tensor library first: direct
`TypedTensor` and `Tensor` APIs run through a chosen CPU or CUDA backend,
while `EagerTensor` and `TracedTensor` add automatic
differentiation when a workflow needs it. Both eager and traced modes support
VJP and JVP. Eager mode also supports PyTorch-style `backward()` for scalar
losses, while traced mode is the main surface for reusable graph transforms and
HVP-style higher-order composition. A first Metal slice (f32 and Complex32
elementwise operations behind the `metal` feature) shares memory with the CPU
engine on macOS; see
[Devices and GPU](https://tensor4all.org/tenferro-rs/guides/devices-and-gpu.html#metal).

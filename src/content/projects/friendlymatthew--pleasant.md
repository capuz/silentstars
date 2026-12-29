---
repo: "friendlymatthew/pleasant"
name: "pleasant"
description: "iterator based GPU computing"
readmeQualityOk: true
url: "https://github.com/friendlymatthew/pleasant"
homepage: "https://crates.io/crates/pleasant"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["gpu", "rust"]
stars: 144
forks: 3
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-07-25T01:24:01Z"
lastCommitAt: "2026-12-29T17:06:44Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 93
undervaluedScore: 32
maintainers: ["friendlymatthew", "gregsadetsky"]
openGraphImageUrl: "https://opengraph.githubassets.com/f43fc753f94207bf0ae4a99ae5bc8fa07bb84e20dc9070d35e3e70a53008883d/friendlymatthew/pleasant"
---

# pleasant

Build GPU compute pipelines in Rust with iterator-style operations

[Documentation](https://docs.rs/pleasant/latest/pleasant/index.html)<br>

This library aims to make expressing parallel algorithms on the GPU both pleasant and performant by providing a small set of composable parallel primitives that compile down to WGSL compute shaders. 

One of the nice properties of parallel algorithms is how frequently seemingly unrelated problems can be expressed in terms of the same handful of primitives. A parallel prefix scan is used in stream compaction, radix sort, run length encoding, and [even JSON parsing](https://chunkofcoal.com/posts/gpu-json). These primitives are expressive enough to solve a wide range of problems, including those Raph Levien calls _humblingly parallel_. [See more examples](https://github.com/friendlymatthew/pleasant/tree/main/examples)

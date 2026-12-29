---
repo: "honeyx86/peload-rs"
name: "peload-rs"
description: "A generic PE loader powered by a user-implemented backend."
readmeQualityOk: true
url: "https://github.com/honeyx86/peload-rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-07-18T17:24:21Z"
lastCommitAt: "2026-12-29T17:39:34Z"
lastReleaseAt: "2026-12-23T19:16:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 64
undervaluedScore: 19
maintainers: ["honeyx86"]
openGraphImageUrl: "https://opengraph.githubassets.com/88075b658b2854bfd4d51deb518b65bed5d467e10834ba95a56ff56c53666b1c/honeyx86/peload-rs"
---

# peload-rs

**A lightweight, backend-agnostic PE loader written in Rust.**

`peload-rs` is a Rust library for manually mapping Portable Executable (PE) images, including DLLs and EXEs, directly from memory.

Designed with portability and flexibility in mind, the crate separates PE loading logic from the underlying execution environment. All platform-specific operations are delegated to a user-provided `LoaderBackend` implementation.

This architecture keeps the core loader independent of operating systems and runtime environments, making it suitable for `no_std` environments and custom execution backends.

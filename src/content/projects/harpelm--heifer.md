---
repo: "HarpeLm/Heifer"
name: "Heifer"
description: "Pure-Rust HEIC/HEIF decoder & encoder (0 unsafe, 0 C, WASM-ready, image crate)"
readmeQualityOk: true
url: "https://github.com/HarpeLm/Heifer"
homepage: "https://harpelm.github.io/Heifer/"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["heic", "heif", "hevc", "image", "image-decoder", "rust", "webassembly", "cli", "codec", "h265"]
stars: 10
forks: 3
openIssues: 1
closedIssues: 25
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-10-07T22:08:10Z"
lastCommitAt: "2026-12-07T14:04:28Z"
lastReleaseAt: "2026-10-31T20:08:55Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 64
maintainers: ["HarpeLm", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1409428491/04718849-23b4-4668-bb37-0020d113e20f"
discussionCount: 1
---

HEIC, HEIF, AVIF and `.heics` decoding and encoding in pure, safe Rust.<br>
No C, no `libheif`, no `dav1d`. Runs in the browser.

[Demo](https://harpelm.github.io/Heifer/) · [Documentation](https://docs.rs/heifer) · [crates.io](https://crates.io/crates/heifer) · [Changelog](https://github.com/HarpeLm/Heifer/blob/HEAD/CHANGELOG.md)

## Why

HEIC is the default photo format on iPhones and many Android phones. Reading it from Rust has
mostly meant binding to `libheif` and `libde265`: a C toolchain, painful cross-compilation, no
`wasm32-unknown-unknown`, and a large C parser in front of untrusted files.

Heifer is an independent implementation of HEIF, HEVC and AV1 in safe Rust
(`#![forbid(unsafe_code)]`), checked against the official conformance bitstreams. It builds
anywhere Rust builds, with nothing to install.

---
repo: "houseme/vips-rs"
name: "vips-rs"
description: "Rust bindings for libvips: fast, low-memory image processing with a safe, ergonomic API."
readmeQualityOk: true
url: "https://github.com/houseme/vips-rs"
homepage: "https://houseme.github.io/vips-rs/"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["imagemagick", "images", "libspng", "libvips", "vips", "webp", "vips-rs", "bindings", "rust"]
stars: 42
forks: 3
openIssues: 3
closedIssues: 3
watchers: 0
contributors: 5
recentReleases: 1
createdAt: "2018-04-18T19:18:39Z"
lastCommitAt: "2026-12-19T16:49:20Z"
lastReleaseAt: "2026-10-21T18:23:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 84
undervaluedScore: 35
maintainers: ["houseme"]
openGraphImageUrl: "https://opengraph.githubassets.com/abf7b68084c1e063083c8f2400e9f9c3807f33dd56996966f425322fd5b1a6de/houseme/vips-rs"
---

# vips-rs

[English](https://github.com/houseme/vips-rs/blob/HEAD/README.md) | [Chinese Simplified](https://github.com/houseme/vips-rs/blob/HEAD/README_CN.md)

Rust bindings for libvips: fast, low-memory image processing with a safe, ergonomic API.

- Safe wrappers over common libvips APIs
- Process-wide initialization and RAII image ownership
- Practical helpers for reading, transforming, and writing images
- Lazy pipeline evaluation (libvips demand-driven processing)

Documentation: https://docs.rs/vips/

## Requirements

- Current stable Rust (edition 2024)
- libvips installed on your system
    - macOS: `brew install vips`
    - Linux: `apt-get install -y pkg-config libvips-dev` (or your distro equivalent)

## Installation

Add to your `Cargo.toml`:

```toml
[dependencies]
vips = "0.5"
```

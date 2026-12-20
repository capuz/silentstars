---
repo: "imazen/zenwebp"
name: "zenwebp"
description: "Pure safe-Rust WebP codec — decodes and encodes faster than libwebp with smaller higher-quality lossy and matching-to-smaller lossless files"
readmeQualityOk: true
url: "https://github.com/imazen/zenwebp"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["decoder", "encoder", "image-codec", "image-processing", "rust", "webp"]
stars: 21
forks: 1
openIssues: 2
closedIssues: 78
watchers: 1
contributors: 56
recentReleases: 4
createdAt: "2026-01-06T06:54:06Z"
lastCommitAt: "2026-12-20T14:54:21Z"
lastReleaseAt: "2026-12-20T14:54:43Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 66
maintainers: ["lilith", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c2b0212c64e8a1fba335f9241c55d6c44af431d13719ba1bc0b031c5f94efaae/imazen/zenwebp"
---

# <img src="https://raw.githubusercontent.com/imazen/zenwebp/main/assets/icon.svg" width="32" height="32" align="absmiddle" alt=""> zenwebp

**zenwebp** is a pure safe-Rust WebP codec that **decodes and encodes faster
than libwebp, with smaller higher-quality lossy files and matching-to-smaller
lossless files**
([reproducible 75-image study](https://github.com/imazen/zenwebp/blob/main/benchmarks/vs_libwebp_2026-12-20.md)).
It supports lossy (VP8) and lossless (VP8L) encode and decode, alpha, animation,
and ICC/EXIF/XMP metadata with no C dependencies, `no_std` + `alloc` support,
and runtime SIMD on x86 (SSE2/SSE4.1/AVX2), ARM64 (NEON), and WASM (SIMD128).

## Quick start

```toml
[dependencies]
zenwebp = "0.5.2"
```

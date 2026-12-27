---
repo: "altqx/libbitsub"
name: "libbitsub"
description: "High-performance WASM renderer/encoder for graphical subtitles (PGS and VobSub), written in Rust."
readmeQualityOk: true
url: "https://github.com/altqx/libbitsub"
homepage: "https://libbitsub.altqx.com"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [64, 36]
stars: 18
forks: 4
openIssues: 1
closedIssues: 6
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-12-05T03:02:25Z"
lastCommitAt: "2026-12-27T07:46:58Z"
lastReleaseAt: "2026-02-18T10:24:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 93
undervaluedScore: 69
maintainers: ["altqx", "Sapd"]
openGraphImageUrl: "https://opengraph.githubassets.com/853904dc30889ff80adc7bba03c1bf280a11417df2707d7ad9cf382e5fd8c189/altqx/libbitsub"
fundingLinks: ["GITHUB:https://github.com/altqx"]
---

# libbit(map)sub

High-performance WASM renderer for graphical subtitles (PGS, VobSub, DVB-SUB, and MKS-embedded VobSub), written in Rust.

Started as a fork of Arcus92's [libpgs-js](https://github.com/Arcus92/libpgs-js), this project was reworked for higher performance and broader format support. It keeps the familiar high-level PGS-oriented API while adding a lower-level parser surface, VobSub support, GPU backends, and worker-backed rendering.

## Features

- PGS (Blu-ray) subtitle parsing and rendering (1-pass RLE decoding, Rust-side tight cropping, and incremental `O(N)` streaming `feed()`)
- VobSub (DVD) subtitle parsing and rendering (bit-exact two-tier debanding, span-split `CHG_COLCON`, and IDX-guided on-demand HTTP Range loading)
- DVB-SUB (ETSI EN 300 743) lazy-indexed parsing and rendering via PES/ES and `"DV"` PTS-framed dumps (64-bit buffered RLE and `O(1)` non-PES noise draining)
- Matroska `.mks` lazy single-pass indexing for embedded `S_VOBSUB` tracks with on-demand zlib inflation and `BlockDuration` timing
- Dual WASM builds: `opt-level = 3` + SIMD128 (`pkg/`) with automatic MVP fallback (`pkg-compat/`)
- WebGPU, WebGL2 (grow-only texture pooling + hardware…

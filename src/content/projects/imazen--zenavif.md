---
repo: "imazen/zenavif"
name: "zenavif"
description: "Pure-Rust AVIF decoder and encoder (rav1d-safe + zenravif), with AVIF parse and serialize crates"
readmeQualityOk: true
url: "https://github.com/imazen/zenavif"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
topics: ["av1", "avif", "decoder", "encoder", "image-codec", "image-processing", "rust"]
stars: 6
forks: 2
openIssues: 7
closedIssues: 43
watchers: 1
contributors: 34
recentReleases: 0
createdAt: "2026-02-07T10:50:53Z"
lastCommitAt: "2026-12-14T19:55:12Z"
lastReleaseAt: "2026-07-17T05:52:46Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 97
undervaluedScore: 71
maintainers: ["lilith"]
openGraphImageUrl: "https://opengraph.githubassets.com/acf8d0991aedf4f641ddc5e304aeebdf8b8b69973b38540626368d1e0da6388e/imazen/zenavif"
---

# <img src="https://raw.githubusercontent.com/imazen/zenavif/main/assets/icon.svg" width="32" height="32" align="absmiddle" alt=""> zenavif

AVIF image decoding and encoding in Rust, built on [rav1d-safe](https://github.com/imazen/rav1d-safe) and [zenavif-parse](https://crates.io/crates/zenavif-parse). Supports 8/10/12-bit color, alpha, HDR metadata, gain maps, and animated sequences.

## Quick start

```toml
[dependencies]
zenavif = "0.2.0"               # decode only (pure-Rust, safe)
# zenavif = { version = "0.2.0", features = ["encode"] }   # add AVIF encoding
```

`decode` returns a [`PixelBuffer`](https://docs.rs/zenpixels) (re-exported as
`zenavif::PixelBuffer`). It carries width, height, stride, bit depth, and color
metadata — it is **not** a flat `Vec<u8>`. See *Getting RGBA8 pixels* below to
get bytes.

```rust
use zenavif::decode;

let avif_data = std::fs::read("image.avif").unwrap();
let image = decode(&avif_data).unwrap();
println!("{}x{}", image.width(), image.height());
```

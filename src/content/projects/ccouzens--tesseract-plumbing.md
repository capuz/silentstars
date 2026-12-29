---
repo: "ccouzens/tesseract-plumbing"
name: "tesseract-plumbing"
description: "Crate to expose a safe version of the tesseract-sys api"
readmeQualityOk: true
url: "https://github.com/ccouzens/tesseract-plumbing"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 11
forks: 14
openIssues: 0
closedIssues: 6
watchers: 2
contributors: 7
recentReleases: 0
createdAt: "2021-03-06T22:06:57Z"
lastCommitAt: "2026-12-29T15:42:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 96
undervaluedScore: 79
maintainers: ["ccouzens", "ava57r"]
openGraphImageUrl: "https://opengraph.githubassets.com/5ff16c032be6d160c444d934f1582abac48f4c8e6ede83bb529d27063ef0b662/ccouzens/tesseract-plumbing"
---

# tesseract-plumbing

Safe, minimal Rust wrapper around [`tesseract-sys`](https://crates.io/crates/tesseract-sys).

Designed to expose the [Tesseract OCR](https://github.com/tesseract-ocr/tesseract) C API safely with a small, auditable `unsafe` surface, sharing Leptonica types via [`leptonica-plumbing`](https://crates.io/crates/leptonica-plumbing). Adding opinionated abstractions is an explicit non-goal—that is left to higher-level libraries built on top of `tesseract-plumbing` (such as [`leptess`](https://crates.io/crates/leptess) and [`tesseract-rs`](https://crates.io/crates/tesseract)).

## Ecosystem

```
leptonica-sys ──┬──► leptonica-plumbing
                │              │
                └──► tesseract-sys ──► tesseract-plumbing
```

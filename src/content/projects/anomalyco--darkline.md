---
repo: "anomalyco/darkline"
name: "darkline"
description: "Darkline: a free, native PDF reader and editor"
readmeQualityOk: true
url: "https://github.com/anomalyco/darkline"
homepage: "https://anoma.ly/darkline"
language: "Rust"
languages: ["Rust"]
languagePcts: [66]
stars: 111
forks: 8
openIssues: 4
closedIssues: 0
watchers: 0
contributors: 9
recentReleases: 10
createdAt: "2026-12-02T21:57:58Z"
lastCommitAt: "2026-12-18T15:05:05Z"
lastReleaseAt: "2026-12-09T00:53:19Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 80
undervaluedScore: 29
maintainers: ["kommander", "thdxr"]
openGraphImageUrl: "https://opengraph.githubassets.com/c8545eaa261b6237b202265d1a79373f50d5630172325428d6ac364ebc596f18/anomalyco/darkline"
---

# Darkline

A free, native PDF reader built in Rust on [Rune](https://github.com/anomalyco/rune): fast rendering, tabs, text selection and search, OCR for scans and images, page editing, markup, forms and signatures. Everything it does is also a command (`darkline`), for scripts and agents. No AI features.

## Build

Rust comes from `rust-toolchain.toml`; use rustup's `cargo`. On Linux, linking needs `libxkbcommon-dev` (and X11 needs `libxkbcommon-x11-0` at run time).

```sh
cargo build --release
scripts/fetch-corpus.sh   # optional: test PDFs into corpus/
```

## Run

```sh
target/release/reader-desktop file.pdf other.pdf   # the app; READER_GPU=0 draws with CPU tiles
target/release/darkline info file.pdf --json      # the CLI; darkline --help lists every command
```

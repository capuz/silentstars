---
repo: "Zencok/baka-ac4"
name: "baka-ac4"
description: "Pure Rust AC-4 audio decoder, command-line tools, and regression tests."
readmeQualityOk: true
url: "https://github.com/Zencok/baka-ac4"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
stars: 5
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-10-26T04:38:22Z"
lastCommitAt: "2026-12-15T09:48:56Z"
lastReleaseAt: "2026-11-24T15:05:26Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 48
maintainers: ["Zencok"]
openGraphImageUrl: "https://opengraph.githubassets.com/6a652a21b9b53620c5e2dd2042b7cda726ebfa7b2074ff413cafd02821c2c863/Zencok/baka-ac4"
---

# baka-ac4

**AC-4 audio decoding and A-JOC speaker rendering in pure Rust.**

**English** · [简体中文](https://github.com/Zencok/baka-ac4/blob/HEAD/README.zh-CN.md)

[Quick start](#quick-start) · [Rust API](#rust-api) · [Output modes](#output-modes) · [Integration](#integration)

`baka-ac4` provides a reusable decoder library and a CLI for converting MP4, M4A and raw AC-4 files to WAV. The decoder runs entirely in Rust, without a C decoder dependency.

Requires Rust **1.100.0**, pinned in `rust-toolchain.toml`.

## Quick start

```sh
cargo install baka-ac4-cli --version 0.2.3 --locked

# Convert channel-coded AC-4 to WAV
baka-ac4 decode input.mp4 output.wav

# Render A-JOC audio to stereo float PCM
baka-ac4 decode --render=stereo --f32 input.mp4 stereo.wav

# Render A-JOC audio to 7.1.4 speaker feeds
baka-ac4 decode --render=7.1.4 --f32 input.mp4 surround.wav

# Inspect frame metadata or benchmark decoding
baka-ac4 toc --render=stereo input.mp4
baka-ac4 bench --render=stereo input.mp4 10
```

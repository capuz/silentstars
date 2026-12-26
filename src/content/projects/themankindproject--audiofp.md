---
repo: "themankindproject/audiofp"
name: "audiofp"
description: "Audio fingerprinting SDK: Wang landmarks, Panako triplets, Haitsma–Kalker, streaming, file decoding, AudioSeal watermark detection."
readmeQualityOk: true
url: "https://github.com/themankindproject/audiofp"
homepage: "https://docs.rs/audiofp"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["audio", "audio-fingerprinting", "audio-processing", "audioseal", "dsp", "fingerprinting", "music-information-retrieval", "no-std", "onnx", "rust"]
stars: 15
forks: 1
openIssues: 19
closedIssues: 113
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-26T17:56:21Z"
lastCommitAt: "2026-12-26T20:38:46Z"
lastReleaseAt: "2026-06-22T15:40:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 93
undervaluedScore: 52
maintainers: ["bravo1goingdark"]
openGraphImageUrl: "https://opengraph.githubassets.com/e29fa568c63401e071f0ddcd2c7a9e69c88726bad9b27df59ad35a0026b49556/themankindproject/audiofp"
---

# audiofp

Audio fingerprinting library for Rust with **classical landmark and band-power algorithms**, **in-memory matching**, **streaming extraction**, **file decoding**, **keyed classical watermarking**, and **AudioSeal-compatible watermark detection**.

## Overview

`audiofp` provides three complementary classical fingerprinters for music identification, each with offline and streaming variants, plus an in-memory matching layer for identification:

| Method | Use Case | Sample Rate | Frame Rate | Output Size |
|--------|----------|-------------|------------|-------------|
| **Wang** | Music ID, Shazam-style matching | 8 kHz | 62.5 fps | ~2.4 KB/s (fan-out 10) |
| **Panako** | Music ID on triplets, with a tempo search[^tempo] | 8 kHz | 62.5 fps | ~2.0 KB/s (fan-out 5) |
| **Haitsma** | Compact dense IDs, fastest extraction | 5 kHz | 78.125 fps | 312 B/s |
| **Matching** | In-memory ID (`WangMatcher`, `HaitsmaMatcher`, …) | — | — | — |
| **Streaming** | Real-time hash emission | (per algorithm) | (per algorithm) | Bit-exact offline parity |
| **Watermark** (deprecated) | AudioSeal detection (BYO ONNX) | 16 kHz | (per model) | Detection + 16-bit message |

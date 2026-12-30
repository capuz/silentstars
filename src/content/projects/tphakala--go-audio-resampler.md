---
repo: "tphakala/go-audio-resampler"
name: "go-audio-resampler"
description: "High-quality audio resampling library for Go, based on libsoxr. Polyphase FIR filtering with Kaiser window design, SIMD acceleration, and professional-grade quality."
readmeQualityOk: true
url: "https://github.com/tphakala/go-audio-resampler"
language: "Go"
languages: ["Go"]
languagePcts: [92]
topics: ["audio", "audio-processing", "dsp", "fir-filter", "golang", "resampling", "sample-rate-conversion", "simd", "soxr"]
stars: 12
forks: 10
openIssues: 10
closedIssues: 34
watchers: 1
contributors: 7
recentReleases: 2
createdAt: "2025-11-24T15:41:26Z"
lastCommitAt: "2026-12-30T11:05:29Z"
lastReleaseAt: "2026-10-17T11:54:41Z"
status: "thriving"
tags: ["hidden_gem", "funded", "fork_magnet"]
healthScore: 88
undervaluedScore: 84
maintainers: ["tphakala", "dependabot[bot]", "foxcornlab"]
openGraphImageUrl: "https://opengraph.githubassets.com/c1e5981293cd8a14df8534458ac947ca5bc6e7dab3c1f98d2b9ce7b7b0a7e16a/tphakala/go-audio-resampler"
fundingLinks: ["GITHUB:https://github.com/tphakala"]
---

Based on [libsoxr](https://sourceforge.net/projects/soxr/) (the SoX Resampler library) by Rob Sykes, this is a complete Go reimplementation delivering professional-grade quality without any C code or external dependencies.

The library implements polyphase FIR filtering with Kaiser window design for professional-grade sample rate conversion, following the multi-stage architecture that makes libsoxr one of the highest-quality resamplers available.

## Contents

- [Features](#features)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Quality Presets](#quality-presets)
- [Precision Modes (float32 vs float64)](#precision-modes-float32-vs-float64)
- [Architecture](#architecture)
- [API Reference](#api-reference)
- [Command-Line Tools](#command-line-tools)
- [Performance](#performance)
- [Dependencies](#dependencies)
- [Contributing](#contributing)
- [Sponsor](#sponsor)
- [License](#license)
- [Acknowledgments](#acknowledgments)

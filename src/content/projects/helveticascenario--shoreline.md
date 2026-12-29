---
repo: "HelveticaScenario/shoreline"
name: "shoreline"
description: "A modular synthesizer with a livecoding interface."
readmeQualityOk: true
url: "https://github.com/HelveticaScenario/shoreline"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [56, 41]
stars: 21
forks: 4
openIssues: 20
closedIssues: 21
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2020-11-22T06:58:44Z"
lastCommitAt: "2026-12-29T11:57:14Z"
lastReleaseAt: "2026-01-13T00:36:01Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 88
undervaluedScore: 59
maintainers: ["HelveticaScenario", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/f0ce17b824d0d8162c55eca5b787c72740f4e4af32abb587d5dd742f6bf46e1b/HelveticaScenario/shoreline"
---

# Shoreline

A real-time modular synthesizer desktop app with a JavaScript DSL for live-coding audio patches, built with Electron and a Rust DSP engine.

## Features

- **JavaScript DSL** - Expressive, fluent API with `$`-prefixed functions for building synthesis patches
- **Real-time Audio** - Low-latency audio processing in Rust via N-API, running directly in-process
- **Live Coding** - Update patches on-the-fly with Alt+Enter
- **Monaco Editor** - Full-featured code editor with autocomplete, inline error highlighting, and oscilloscope overlays
- **UI Sliders** - Bind real-time UI sliders to signal parameters with `$slider()`
- **Module Library** - Oscillators, filters, effects, sequencers, envelopes, and more

## Quick Start

### Prerequisites

- Rust (latest stable)
- Node.js 26.15+
- pnpm 12+
- cmake

> **Note:** This project pins its Node.js and pnpm versions in `mise.toml`. With [mise](https://mise.jdx.dev/) installed, run `mise install` in the repository to get them; mise then uses them whenever you work in it.

### Acquiring submodules

On macOS, the Syphon bridge builds the Syphon framework from a git submodule. Fetch it after cloning:

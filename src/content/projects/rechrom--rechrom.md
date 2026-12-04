---
repo: "rechrom/rechrom"
name: "rechrom"
description: "Rebuilding Chromium. In Rust. A modular browser engine for browsers and apps."
readmeQualityOk: true
url: "https://github.com/rechrom/rechrom"
homepage: "https://rechrom.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 12
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-07T07:23:45Z"
lastCommitAt: "2026-12-04T19:22:12Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 47
maintainers: ["wyattzheng"]
openGraphImageUrl: "https://opengraph.githubassets.com/87de94370893411e4981b14de6a40d0ad0c8a9e7d8d834f1ea3e44b641a81e5f/rechrom/rechrom"
---

# Rechrom

**Rebuilding Chromium. In Rust.**

Rechrom is a modular browser engine for browsers and apps. It rebuilds Chromium concepts piece by piece in Rust, with clear boundaries between DOM, layout, paint, tiling, rendering, and display.

[Website](https://rechrom.dev) · [GitHub](https://github.com/rechrom/rechrom)

> Rechrom is in active development. Version `0.0.1` establishes the engine architecture and a runnable desktop browser; web-platform coverage and public APIs are still evolving.

## Architecture

```text
DOM / CSSOM
    ↓ mutations
StyleEngine
    ↓ ComputedStyle
LayoutEngine
    ↓ layout result
PaintEngine
    ↓ PaintArtifact
Compositor
    ↓ CompositorFrame
Viz
    ↓ aggregate render pass
Renderer / Display
```

The repository is organized around importable engine crates. [`crates/browser`](https://github.com/rechrom/rechrom/blob/HEAD/crates/browser) is the main integration library. [`apps/rechrom`](https://github.com/rechrom/rechrom/blob/HEAD/apps/rechrom) is the desktop browser shell and stays outside the reusable engine packages.

The current implementation includes:

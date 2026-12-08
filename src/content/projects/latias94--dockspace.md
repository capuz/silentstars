---
repo: "Latias94/dockspace"
name: "dockspace"
description: "Renderer-neutral docking engine for Rust editor UIs, with egui adapters and a host integration kit."
readmeQualityOk: true
url: "https://github.com/Latias94/dockspace"
homepage: "https://frankorz.com/dockspace/"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["docking", "egui", "gui", "layout", "rust", "wasm"]
stars: 26
forks: 3
openIssues: 0
closedIssues: 1
watchers: 4
contributors: 1
recentReleases: 3
createdAt: "2025-12-14T14:44:49Z"
lastCommitAt: "2026-12-08T17:58:43Z"
lastReleaseAt: "2026-12-01T08:44:29Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 67
maintainers: ["Latias94"]
openGraphImageUrl: "https://opengraph.githubassets.com/8683745b02c33c11c4499f86481d285b49dc5dfc0342b2255a644356d11ab0e9/Latias94/dockspace"
---

# <img src="https://raw.githubusercontent.com/Latias94/dockspace/HEAD/site/icon.svg" width="48" height="48" alt=""> Dockspace

Dockspace is a renderer-neutral docking layout, constraint solver, gesture, and multiview engine for Rust editor UIs, shipping with zero-fork adapters for **`gpui-kit`** ([`gpui_kit_dockspace`](https://github.com/Latias94/dockspace/blob/HEAD/crates/gpui_kit_dockspace)), official crates.io **`egui` / `eframe`** ([`egui_dockspace`](https://github.com/Latias94/dockspace/blob/HEAD/crates/egui_dockspace)), and a terminal **`ratatui`** integration.

[Examples](https://github.com/Latias94/dockspace/blob/HEAD/docs/EXAMPLES.md) · [Architecture ADR-0009](https://github.com/Latias94/dockspace/blob/HEAD/docs/adr/0009-v030-architecture.md) · [Changelog](https://github.com/Latias94/dockspace/blob/HEAD/CHANGELOG.md)

`Rust 1.88+ Core / 1.95+ egui (Edition 2024)` · `#![forbid(unsafe_code)]` Core & Adapters · `gpui-kit 0.12` · `egui / eframe 0.38` · `v0.3.0`

---

## Architecture (`v0.3.0`)

Dockspace `v0.3.0` is a clean, sharply layered 5-crate architecture that preserves and extends Dear ImGui Docking + Multiviewport capabilities with **zero UI framework forks**:

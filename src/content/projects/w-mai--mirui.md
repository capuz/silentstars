---
repo: "W-Mai/mirui"
name: "mirui"
description: "A lightweight, no_std ECS-driven UI framework for embedded, desktop, and WebAssembly"
readmeQualityOk: true
url: "https://github.com/W-Mai/mirui"
homepage: "https://mirui.rs/"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["ecs", "embedded", "framework", "gui", "no-std", "rust", "ui", "wasm"]
stars: 69
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-06T09:23:34Z"
lastCommitAt: "2026-11-30T15:16:26Z"
lastReleaseAt: "2026-05-09T19:03:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 34
maintainers: ["W-Mai"]
openGraphImageUrl: "https://opengraph.githubassets.com/13de93244374fa717fe3ad1fbe58fa97842af413acb2d13d74566b6625ec9965/W-Mai/mirui"
---

· <a href="https://mirui.rs/docs/">Manual</a>
    · <a href="#quick-start">Quick Start</a>
    · <a href="#architecture--targets">Architecture</a>
    · <a href="#live-gallery--examples">Examples</a>
    · <a href="#feature-flags">Features</a>
    · <a href="#documentation">Docs</a>

> The hero artwork above is the **Iris** demo — one component tree rendered by mirui at `128×160`, `240×240`, `390×844`, and `1280×800`.

---

## Quick Start

Add `mirui` to `Cargo.toml`:

```toml
[dependencies]
mirui = { version = "0.57", features = ["sdl"] }
```

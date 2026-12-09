---
repo: "chrislanejones/rust-wasm-photo-tool"
name: "rust-wasm-photo-tool"
description: "Image Horse: a photo editor that runs in your browser. The image engine is Rust compiled to WebAssembly; the UI is React and TypeScript. Works with no account."
readmeQualityOk: true
url: "https://github.com/chrislanejones/rust-wasm-photo-tool"
homepage: "https://imagehorse.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [75]
topics: ["image-editor", "photo-editor", "react", "rust", "typescript", "wasm", "webassembly"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-25T06:36:03Z"
lastCommitAt: "2026-12-09T16:13:38Z"
lastReleaseAt: "2026-08-18T21:01:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 61
maintainers: ["chrislanejones", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/3c16ceeefcde27b2961b19b534a1236ba756b1c2f402019367249076b68f8bb0/chrislanejones/rust-wasm-photo-tool"
---

# Image Horse

**Live:** [imagehorse.app](https://imagehorse.app/) &nbsp;·&nbsp; **Editor:** [edit.imagehorse.app](https://edit.imagehorse.app/) &nbsp;·&nbsp; [](https://github.com/chrislanejones/rust-wasm-photo-tool/actions/workflows/ci.yml)

A browser-based image annotation and editing tool powered by **Rust/WASM** for pixel-level operations, **React + TypeScript** with **Zustand** state stores for the UI, and **Convex** for optional cloud persistence. Edits run locally in WebAssembly and your originals + edits live in the browser's **IndexedDB** — your pixels never leave the tab unless you sign in for persistence or AI features. Includes a **batch editor** that works across a whole gallery in one pass — stamp a logo, apply text, bulk-rename by pattern, or name every photo from what is actually in it with a local describer that needs no account and no per-image cost.

> Previously called **Clone Stamp App** — the app grew well beyond its origins as a single clone stamp tool.

## Quick start

Needs Node + [pnpm](https://pnpm.io/), and the Rust toolchain plus
[`wasm-pack`](https://rustwasm.github.io/wasm-pack/) to build the engine.

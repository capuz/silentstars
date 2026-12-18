---
repo: "dhruvasagar/lattice"
name: "lattice"
description: "A modal, GPU-accelerated, plugin-first text editor in Rust"
readmeQualityOk: true
url: "https://github.com/dhruvasagar/lattice"
homepage: "https://dhruvasagar.github.io/lattice"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["rust", "vim", "editor", "modal-editing", "emacs", "gpu-accelerated", "lsp", "plugin-system", "tree-sitter", "wasm"]
stars: 43
forks: 1
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-05-02T11:50:45Z"
lastCommitAt: "2026-12-18T09:22:16Z"
lastReleaseAt: "2026-10-15T15:46:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 50
maintainers: ["dhruvasagar"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1227231339/b1f8f320-b2f5-405c-9e3e-623857259024"
fundingLinks: ["GITHUB:https://github.com/dhruvasagar"]
discussionCount: 0
---

A modal, GPU-accelerated, plugin-first text editor written in Rust.
	Combines <strong>vim's modal editing power</strong> with
	multi-threaded core.

> **Alpha.** Lattice is usable today and still changing: expect rough edges,
> and breaking changes before 1.0. Please report what you hit in
> [issues](https://github.com/dhruvasagar/lattice/issues), or come and ask on
> [Discord](https://discord.gg/qbTW5gP4mz).

## Why lattice

Vim has the best language for editing text. Emacs has the best idea for
everything around it: make it all a buffer, and let the user program it. Both
run their plugins on the thread that handles your keys, so a slow plugin makes
a slow editor. Lattice brings the two ideas together on a multi-threaded core
written in Rust.

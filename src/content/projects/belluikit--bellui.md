---
repo: "belluikit/bellui"
name: "bellui"
description: "Cross-platform Go UI toolkit with Material Design 3 widgets and WebGPU rendering, for desktop, mobile and the web. Forked from Fyne."
readmeQualityOk: true
url: "https://github.com/belluikit/bellui"
homepage: "https://bellui.com"
language: "Go"
languages: ["Go"]
languagePcts: [94]
topics: ["cross-platform", "desktop", "go", "golang", "gui", "material-design", "mobile", "ui-toolkit", "wasm", "webgpu"]
stars: 29
forks: 1
openIssues: 95
closedIssues: 759
watchers: 0
contributors: 5
recentReleases: 9
createdAt: "2026-07-26T08:25:14Z"
lastCommitAt: "2026-12-03T02:55:49Z"
lastReleaseAt: "2026-11-23T10:56:47Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 49
maintainers: ["bfrancojr", "trendvidia"]
openGraphImageUrl: "https://opengraph.githubassets.com/25237286e6ba7b089ea38a6fee0df321de6638594114d34fb235889061830f5c/belluikit/bellui"
discussionCount: 0
---

# About

**Bellui** is an easy-to-use UI toolkit and app API written in Go, for building
applications that run on desktop and mobile devices from a single codebase.

Bellui began as a fork of the [Fyne](https://fyne.io) toolkit and diverges
substantially from it; it is not intended to merge back. Highlights: a Material Design 3 theme system and component set, a
reworked package architecture (`geo`/`event`/`core` as the source of truth for
fundamental types), goroutine-safe widget APIs, and WebGPU rendering by default (Metal, Vulkan,
D3D12, browser WebGPU) with a deprecated OpenGL fallback behind the `gl` build tag. See `docs/notes/`
(per-area design detail) and `ROADMAP.md` for details.
Module path: `github.com/belluikit/bellui`

# Why Bellui

Bellui exists to make building apps simpler and more predictable:

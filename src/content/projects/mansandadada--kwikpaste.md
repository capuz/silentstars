---
repo: "ManSanDADADA/KwikPaste"
name: "KwikPaste"
description: "KwikPaste · A fast, local-first clipboard manager for macOS and Windows, written in pure Rust with a GPU-rendered native UI (GPUI). No WebView, tiny memory footprint."
originalDescription: "快贴 KwikPaste · A fast, local-first clipboard manager for macOS and Windows, written in pure Rust with a GPU-rendered native UI (GPUI). No WebView, tiny memory footprint."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ManSanDADADA/KwikPaste"
homepage: "https://paste.fastthree.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [87]
topics: ["clipboard", "clipboard-history", "clipboard-manager", "desktop-app", "macos", "productivity", "rust", "windows", "gpui", "local-first"]
stars: 102
forks: 14
openIssues: 13
closedIssues: 51
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-09-22T08:42:11Z"
lastCommitAt: "2026-12-30T10:27:40Z"
lastReleaseAt: "2026-12-22T17:49:25Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 85
undervaluedScore: 38
maintainers: ["ManSanDADADA"]
openGraphImageUrl: "https://opengraph.githubassets.com/bd6c42512d3f3ea0e43a9477ea5a7b2c9ea2c9bdfd952a8894aa5cff16df9a46/ManSanDADADA/KwikPaste"
---

Press <kbd>Alt+C</kbd> (on Mac, <kbd>⌃⌥C</kbd>) to find text, images, and files you've copied. Supports searching content and notes, and filtering by source app and content type.

## Pure Rust architecture, GPU-native rendering

KwikPaste 2.x's desktop app is written in pure Rust. Clipboard monitoring, SQLite FTS5 full-text search, and UI interaction all run in the main process. [GPUI](https://www.gpui.rs) draws windows directly on the GPU, using Direct3D 11 on Windows and Metal on macOS, with no embedded WebView.

In this Windows self-test, one minute after the panel was hidden, **the main process's private working set dropped from 20.8 MiB to 2.5 MiB, a reduction of about 88%.**

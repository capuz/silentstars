---
repo: "Hamed-Ej/rpdf"
name: "rpdf"
description: "A fast, minimal, native PDF reader for Windows built in Rust with GPUI and hayro."
readmeQualityOk: true
url: "https://github.com/Hamed-Ej/rpdf"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 29
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-12-17T01:11:18Z"
lastCommitAt: "2026-12-21T19:49:31Z"
lastReleaseAt: "2026-12-21T19:40:24Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 33
maintainers: ["Hamed-Ej"]
openGraphImageUrl: "https://opengraph.githubassets.com/15ef6311146dc01b7318ad6c3e52a246d0a977b864e7fde65281075be4e7bdf3/Hamed-Ej/rpdf"
---

# rPDF

**A fast, minimal, native PDF reader for Windows — built in Rust.**

No WebView. No bundled Chromium. No system PDF libraries.<br>
Just a GPU-rendered native window and a pure-Rust PDF rasterizer.

## Overview

rPDF opens each PDF in its own tab. Press **Ctrl+K** to find a command, switch documents, or jump to a heading. Press **Ctrl+Shift+A** to preview a theme on the page you’re reading.

| Find a command | Preview a theme |
| --- | --- |
|  |  |

- **Pure native rendering** — GPU-accelerated UI via [GPUI](https://gpui.rs), with pages rasterized by [hayro](https://github.com/LaurenzV/hayro).
- **Crisp at any zoom** — tile-based rendering at the exact effective scale for sharp text at 1:1 device pixels.
- **Fast and lightweight** — lazy background rasterization, bounded caches, and a compact release binary (~22 MB).
- **Thoughtful details** — tabs, highlights, search, bookmarks, outline navigation, community themes, page themes, focus mode, fullscreen, and drag-and-drop.

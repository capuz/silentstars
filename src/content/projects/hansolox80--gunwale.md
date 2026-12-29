---
repo: "Hansolox80/gunwale"
name: "gunwale"
description: "Lightweight, minimalist desktop web browser in Rust (tao + wry) with a Memory Saver that sleeps inactive tabs."
readmeQualityOk: true
url: "https://github.com/Hansolox80/gunwale"
homepage: "https://gunwale.site"
language: "Rust"
languages: ["Rust"]
languagePcts: [67]
topics: ["adblock", "browser", "cross-platform", "lightweight", "open-source", "privacy", "rust", "web-browser", "webkitgtk", "webview2"]
stars: 157
forks: 27
openIssues: 38
closedIssues: 5
watchers: 1
contributors: 6
recentReleases: 9
createdAt: "2026-12-19T21:59:22Z"
lastCommitAt: "2026-12-28T03:59:06Z"
lastReleaseAt: "2026-12-28T02:26:43Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 64
undervaluedScore: 30
maintainers: ["Hansolox80", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/9a5de4135185cdb655eb672968b57ace478dbb20e4d0575308518acde4c7371a/Hansolox80/gunwale"
---

A calm, lightweight desktop browser built in Rust on your OS web engine.
  1.0-b8 &bull; Keel (Open Sea) &middot; MIT &middot; <a href="https://github.com/Hansolox80/gunwale/releases">Releases</a> &middot; <a href="VERSIONING.md">Versioning</a> &middot; <a href="design.md">Design</a>

Gunwale is an open-source desktop browser written in Rust (`tao` + `wry`, edition 2024). Instead of bundling Chromium, it uses the web engine already installed on your system (WebView2 on Windows, WebKitGTK 4.1 on Linux, WKWebView on macOS) behind a frameless interface made of plain embedded HTML, CSS, and JavaScript. The Windows release binary is about **7 MB** (`lto = "fat"`, stripped, no executable packer) with no Electron, Node.js, React, bundler, telemetry, or background update daemon.

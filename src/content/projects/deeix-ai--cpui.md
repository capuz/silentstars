---
repo: "DEEIX-AI/cpui"
name: "cpui"
description: "Native desktop apps in Rust, rendered on the CPU."
readmeQualityOk: true
url: "https://github.com/DEEIX-AI/cpui"
homepage: "https://cpui.io"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["cpui", "framework", "gui", "rust", "icons", "immediate-mode", "ui"]
stars: 94
forks: 6
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-28T09:44:59Z"
lastCommitAt: "2026-11-30T12:27:14Z"
lastReleaseAt: "2026-11-29T10:20:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 26
maintainers: ["chenyme"]
openGraphImageUrl: "https://opengraph.githubassets.com/9757e97d40e71c3c32b79a3860a5e8dfd4cecd4112cef9d5cffc717bcbfdb604/DEEIX-AI/cpui"
---

CPUI is a native UI framework for Rust desktop applications. It renders entirely on the CPU, requires no GPU, and an 800×600 window uses only 27 MB of memory.

> **CPUI 0.1 is the first release series.** Support for each platform is listed under [Platforms](#platforms).

## Features

- **Native.** Applications compile to machine code, with no browser or script runtime. Windows, input methods, the clipboard, file dialogs and accessibility use the operating system's own interfaces.
- **Lightweight.** An idle 800×600 window uses 27 MB of memory. The `hello` example builds to a 2 MB executable and opens its window within 100 ms on macOS.
- **Fast.** An idle window draws nothing, and a change redraws only the affected region. A full 800×600 frame takes about 0.1 ms; scrolling a 100,000-row list takes about 0.2 ms per frame. See [Performance](https://cpui.io/guides/performance/).
- **Immediate mode.** The interface is a function of the application's state. Widgets return their results where they are called, so `if ui.button("Save").clicked()` is a complete click handler, and application data never needs to be synchronized with the interface.

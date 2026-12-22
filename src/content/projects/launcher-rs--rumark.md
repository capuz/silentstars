---
repo: "launcher-rs/rumark"
name: "rumark"
description: "Rumark (拾墨) — a block-based Markdown editor built on rgpui: WYSIWYG and source-mode editing, native desktop UI, HTML / PDF / Word export, and Chinese typesetting support."
originalDescription: "拾墨（Rumark）—— 基于 rgpui 的块式 Markdown 编辑器：所见即所得与源码双模式编辑，原生桌面 UI，支持 HTML / PDF / Word 导出与中文排版。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/launcher-rs/rumark"
homepage: "https://launcher-rs.github.io/rumark/"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["desktop-app", "editor", "markdown", "markdown-editor", "rgpui", "rust", "wysiwyg"]
stars: 23
forks: 1
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 0
recentReleases: 10
createdAt: "2026-10-16T18:02:46Z"
lastCommitAt: "2026-12-22T12:57:52Z"
lastReleaseAt: "2026-11-29T08:54:50Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 89
undervaluedScore: 53
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/de3d127ecb88746e8d084464d607f91f13d92008cd1b3980baf0d84a7db4cf58/launcher-rs/rumark"
---

# Rumark（茹墨）

A block-based Markdown editor built on [`rgpui`](https://crates.io/crates/rgpui) 1.9.0, with two modes: WYSIWYG editing in rendered view and Markdown source editing. The same document model covers Windows / Linux desktop, Android, Web/WASM, and plain-text terminal (TUI).

> Formerly known in Chinese as 「拾墨」. Too many people already use that name (other projects and brands use it too), so to avoid confusion the Chinese name was changed to 「茹墨」. The English name stays Rumark.

> Current releases and on-device testing focus mainly on Windows desktop, Android, and Web. Linux can be built from source. CI runs `fmt` / `clippy`, TUI builds, Android library checks, and Web deployment on Ubuntu.

## Quick start

Prerequisites: Rust 2024 edition (≥ 1.85) and Cargo. The desktop build needs the platform-native dependencies of the `rgpui` desktop backend. Web builds additionally require the `wasm32-unknown-unknown` target and `trunk`. Android packaging and Windows installers use the `rgpui` CLI.

```sh
cargo run -p rumark -- [FILES...]
```

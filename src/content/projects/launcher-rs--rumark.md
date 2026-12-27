---
repo: "launcher-rs/rumark"
name: "rumark"
description: "Rumark (茹墨) — a block-based Markdown editor built on rgpui: WYSIWYG and source editing modes, covering desktop / Android / Web / TUI, with HTML / PDF / Word / EPUB export and Chinese typesetting."
originalDescription: "Rumark (茹墨) —— 基于 rgpui 的块式 Markdown 编辑器：所见即所得与源码双模式编辑，覆盖桌面 / Android / Web / TUI，支持 HTML / PDF / Word / EPUB 导出与中文排版。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/launcher-rs/rumark"
homepage: "https://launcher-rs.github.io/rumark/"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["desktop-app", "editor", "markdown", "markdown-editor", "rgpui", "rust", "wysiwyg", "android", "wasm"]
stars: 24
forks: 2
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 0
recentReleases: 10
createdAt: "2026-10-16T18:02:46Z"
lastCommitAt: "2026-12-27T12:44:39Z"
lastReleaseAt: "2026-11-29T08:54:50Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 53
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/3cc5bf203fa2593b8e82e1812657c6deeb4568eb76dfd7cce1e1595d11aec78a/launcher-rs/rumark"
---

# Rumark（茹墨）

A block-based Markdown editor built on [`rgpui`](https://crates.io/crates/rgpui) 1.9.2, with two modes: WYSIWYG editing of the rendered view, and Markdown source editing. The same document model covers Windows / Linux desktop, Android, Web/WASM, and plain-text terminal (TUI).

> About the name: the main brand is **Rumark**, and the Chinese name is **茹墨** (formerly **拾墨**, changed because too many projects shared that name). 「茹」 means to contain or absorb, as in 茹古涵今 (to draw on the past and embrace the present). 「茹墨」 means containing ink and absorbing text, which suits the spirit of the editor. It is also homophonous with 如墨 ("like ink"), evoking the poetic sense of writing as freely as ink flows from the brush.

> Current releases and on-device verification focus mainly on Windows desktop, Android, and Web. Linux can be built from source. CI runs `fmt` / `clippy`, the TUI build, Android library checks, and Web deployment on Ubuntu. The TUI is an experimental plain-text form constrained by the terminal character grid. Its overall results are not good, and it is only suitable for light viewing and plain-text editing.

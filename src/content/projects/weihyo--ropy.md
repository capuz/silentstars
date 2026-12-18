---
repo: "weihyo/ropy"
name: "ropy"
description: "Cross-platform, lightweight clipboard manager written in Rust and GPUI."
readmeQualityOk: true
url: "https://github.com/weihyo/ropy"
language: "Rust"
languages: ["Rust"]
languagePcts: [87]
topics: ["clipboard", "clipboard-manager", "gui", "rust-lang", "gpui", "gpui-kit"]
stars: 251
forks: 16
openIssues: 5
closedIssues: 226
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-12-08T13:58:30Z"
lastCommitAt: "2026-12-18T15:08:38Z"
lastReleaseAt: "2026-02-27T07:29:50Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 38
maintainers: ["weihyo"]
openGraphImageUrl: "https://opengraph.githubassets.com/6bd93612a0f0116b3d5b6ead32127a0060cfb6f7e9793dcf6a4d5ef931804dc8/weihyo/ropy"
discussionCount: 2
---

## Features

- Tracks text, rich text (HTML/RTF), images, and file paths with content-based deduplication.
- Switchable list and grid layouts, with full-history search (case-sensitive, whole-word, and content-type filters).
- Hover or hold `Space` to preview text and images; pin or favorite records to keep them out of automatic cleanup.
- Runs on macOS, Windows, and Linux (X11 and native [Wayland](https://github.com/weihyo/ropy/blob/HEAD/docs/wayland.md), compositor-dependent), with system tray integration and in-app updates.
- Configurable global hotkey, history shortcuts, custom themes, language, autostart, and confirmation mode.

## Installation

Download pre-built binaries from [Releases](https://github.com/weihyo/ropy/releases), or install via a package manager below.

### macOS

Install with the self-hosted [Homebrew tap](https://github.com/weihyo/homebrew-tap) (`brew upgrade --cask ropy` to update):

```sh
brew install --cask weihyo/tap/ropy
```

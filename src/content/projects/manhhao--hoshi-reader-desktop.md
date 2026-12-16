---
repo: "Manhhao/Hoshi-Reader-Desktop"
name: "Hoshi-Reader-Desktop"
description: "Japanese EPUB reader for macOS and Windows"
readmeQualityOk: true
url: "https://github.com/Manhhao/Hoshi-Reader-Desktop"
language: "Rust"
languages: ["Rust", "Svelte"]
languagePcts: [38, 31]
stars: 86
forks: 14
openIssues: 2
closedIssues: 14
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-07-01T18:23:25Z"
lastCommitAt: "2026-12-16T02:10:56Z"
lastReleaseAt: "2026-10-10T19:47:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 96
undervaluedScore: 38
maintainers: ["Manhhao", "5upernova-heng"]
openGraphImageUrl: "https://opengraph.githubassets.com/02c3237737f374172935af64a55841bf2a2b8b45d76dd0ad105390b5e014719b/Manhhao/Hoshi-Reader-Desktop"
fundingLinks: ["GITHUB:https://github.com/Manhhao", "KO_FI:https://ko-fi.com/manhhao"]
---

# Hoshi Reader Desktop

Desktop version of [Hoshi Reader](https://github.com/Manhhao/Hoshi-Reader) and [Hoshi Reader Android](https://github.com/HuangAntimony/Hoshi-Reader-Android), made using Tauri and Svelte.

## Download

Download the `.dmg` for macOS 15+ (Apple Silicon) or the `-setup.exe` for Windows.

## Features

- Vertical (縦書き) and horizontal (横書き) text
- Pop-up dictionary with support for Yomitan term, frequency, pitch and kanji dictionaries
- Audio support for local and remote sources
- Sasayaki (audiobooks)
- Reading statistics
- Mining using AnkiConnect (mainly supports handlebars used by [Lapis](https://github.com/donkuri/lapis#how-to-use-lapis))
- Syncing of books, shelves, bookmarks, highlights and Sasayaki with iOS and Android

## Development

### Prerequisites

- [Rust](https://rustup.rs/) 1.88+
- [Node.js](https://nodejs.org/) 22.12+
- [pnpm](https://pnpm.io/)
- [CMake](https://cmake.org/) 3.24+
- A C++23 compiler
  - macOS: Xcode Command Line Tools
  - Windows: Visual Studio with *Desktop development with C++ workload* and *C++ Clang tools for Windows*

### Run

```sh
pnpm install
pnpm tauri dev
```

### Build

Build release bundles without signing keys:

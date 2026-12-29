---
repo: "pedrohgmacedo/musicdb"
name: "musicdb"
description: "musicdb is a library and CLI tool to decrypt, parse, inspect, and export Apple Music .musiclibrary and Library.musicdb files to SQLite and JSON."
readmeQualityOk: true
url: "https://github.com/pedrohgmacedo/musicdb"
homepage: "https://crates.io/crates/musicdb"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["apple-music", "itunes", "music-library", "musicdb", "parser", "rust"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-14T18:24:50Z"
lastCommitAt: "2026-12-29T00:15:21Z"
lastReleaseAt: "2026-12-16T18:29:03Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 60
maintainers: ["pedrohgmacedo"]
openGraphImageUrl: "https://opengraph.githubassets.com/e07aac19c3f7da915a8766a94d9566fe43947b7e908113183d9a784a9ded07ec/pedrohgmacedo/musicdb"
---

# musicdb

**musicdb** is a Rust library and command-line tool for reading, inspecting and exporting `Apple Music Library.musiclibrary` bundles to SQLite and JSON on macOS, Windows and Linux.

Apple doesn't document the `.musicdb` format, and modern Apple Music no longer keeps an `iTunes Music Library.xml` file updated on disk. This crate decrypts and decompresses `Library.musicdb`, parses the binary sections, and builds a typed library model you can query from Rust or export to SQLite and JSON.

> **Status:** The binary format is reverse-engineered and still changing as new Apple Music versions ship, so this crate stays on `0.x` on purpose. It has been tested against libraries from Apple Music and Apple TV 1.4 through 1.7 (format `20.2` through `24.1`, `.musiclibrary` / `.tvlibrary`) on macOS and Windows.

## Installation

### Prebuilt binaries

Download the latest prebuilt archive for macOS, Windows, or Linux from [GitHub Releases](https://github.com/pedrohgmacedo/musicdb/releases/latest), extract `musicdb` (or `musicdb.exe`), and run it from your terminal.

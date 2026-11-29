---
repo: "elarisbrowser/elaris"
name: "elaris"
description: "Elaris web browser"
readmeQualityOk: true
url: "https://github.com/elarisbrowser/elaris"
homepage: "https://elarisbrowser.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [78]
topics: ["appkit", "browser", "cpp", "engine", "gpui", "ladybird", "linux", "macos", "rust"]
stars: 246
forks: 14
openIssues: 11
closedIssues: 151
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2026-09-28T17:39:28Z"
lastCommitAt: "2026-11-29T12:23:52Z"
status: "thriving"
tags: ["funded"]
healthScore: 98
undervaluedScore: 29
maintainers: ["TheoSlater", "mohak34", "sricharanandra"]
openGraphImageUrl: "https://opengraph.githubassets.com/f6ee115302a0a4e5286cdb4b4c8cc30c93406d62f5592bc40e73e2a6e330cbb4/elarisbrowser/elaris"
fundingLinks: ["GITHUB:https://github.com/elarisbrowser", "KO_FI:https://ko-fi.com/F8O123TMDU"]
---

> **Pre-alpha.** Elaris is under active development. Expect rough edges and breaking changes.

## What Elaris does

Elaris pairs the Ladybird web engine with a Rust interface built on Rune. The browser is inspired by Arc, with vertical and horizontal tabs, live link previews (Peek), and Split View. It also has private windows, downloads, history, and session restore. macOS and Linux are the current development targets.

## Quick start from source

Install Git and Python 3.9 or newer, then clone the repository:

```sh
git clone https://github.com/elarisbrowser/elaris.git
cd elaris
```

**Work on the interface:** run `./elaris setup --ui --run`. This builds and opens the browser shell without Ladybird, so it cannot load websites. On macOS, install the Xcode Command Line Tools first. Homebrew and full Xcode are not needed for this route.

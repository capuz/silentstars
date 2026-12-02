---
repo: "statico/nethack-tiles-client"
name: "nethack-tiles-client"
description: "🧙 Play NetHack on the public servers with graphical tiles — a desktop client for macOS, Windows and Linux"
readmeQualityOk: true
url: "https://github.com/statico/nethack-tiles-client"
homepage: "https://github.com/statico/nethack-tiles-client"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
topics: ["desktop-app", "nethack", "react", "roguelike", "rust", "ssh", "tauri", "tiles", "typescript", "ai-generated"]
stars: 8
forks: 1
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 4
recentReleases: 2
createdAt: "2026-08-01T23:10:24Z"
lastCommitAt: "2026-12-01T23:55:54Z"
lastReleaseAt: "2026-12-01T21:12:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 45
maintainers: ["claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1319678904/fe66f971-6940-4661-965a-3a2ca095fc9f"
---

# NetHack Tiles Client

A cross-platform desktop client for playing NetHack on the public servers
(nethack.alt.org, Hardfought) with graphical tiles. It connects over SSH, reads
the `vt_tiledata` escape codes the servers already emit, and paints the vanilla
16×16 tileset over the map. Games run on the server, so scores, dumplogs and
ttyrecs are unaffected.

It will also run a NetHack installed on this machine, in a pseudo-terminal —
see [Playing locally](#playing-locally).

The app is all Rust. The window is native and uses
[Rune](https://github.com/anomalyco/rune); there is no web view.

## Installing

On macOS, with [Homebrew](https://brew.sh):

```sh
brew install --cask statico/tap/nethack-tiles-client
```

That taps [statico/homebrew-tap](https://github.com/statico/homebrew-tap) the
first time and puts the app in `/Applications`. Later:

```sh
brew upgrade --cask nethack-tiles-client   # get the newest release
brew uninstall --cask nethack-tiles-client # remove the app
```

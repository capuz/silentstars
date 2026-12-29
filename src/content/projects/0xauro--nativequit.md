---
repo: "0xAuro/NativeQuit"
name: "NativeQuit"
description: "Standalone VISE plugin that adds a Quit Game option and native-style confirmation modal to the pause menu"
readmeQualityOk: true
url: "https://github.com/0xAuro/NativeQuit"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["rust", "vise-plugin"]
stars: 59
forks: 4
openIssues: 1
closedIssues: 12
watchers: 2
contributors: 6
recentReleases: 10
createdAt: "2026-12-18T08:19:10Z"
lastCommitAt: "2026-12-29T17:36:49Z"
lastReleaseAt: "2026-12-22T07:31:00Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 40
maintainers: ["0xAuro", "0xauro-release[bot]", "JGtm"]
openGraphImageUrl: "https://opengraph.githubassets.com/618c8fc293e195231d12a144f95731a556429fb53bf2d0c5c4315993abb66359/0xAuro/NativeQuit"
---

Standalone <a href="https://github.com/letilav0/VISE">VISE</a> plugin that adds a <strong>Quit Game</strong> option with a native-style confirmation modal directly to the in-game Pause Menu across any compatible port.

---

## Disclaimer

GPL-3.0-or-later. Not affiliated with the game's rights holder. This repo ships no game files, assets, saves, or proprietary SDK binaries.

> **Warning**
>
> `.asi` plugins run native code inside the host. Only use mods from sources you trust.

## Compatibility & Requirements

- Windows 10 or 11 x64
- [VISE loader](https://github.com/letilav0/VISE) (`v1.2.0+` recommended; `v1.1.0+` minimum, ABI 1.10+) installed with a working `plugins/` folder
- Any VISE-compatible host runtime (uses zero memory hooks or game RVAs)

## Quick start

### Install 

1. Download **`NativeQuit-vX.Y.Z.zip`** from [Releases](https://github.com/0xAuro/NativeQuit/releases).
2. Extract `NativeQuit.asi` and `NativeQuit.ini` into your host's `plugins/` folder next to your other VISE modules.

No Rust or `cargo` needed.

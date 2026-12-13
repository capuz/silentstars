---
repo: "FabLrc/dq9-rust"
name: "dq9-rust"
description: "A Rust reimplementation of Dragon Quest IX – Sentinels of the Starry Skies (Nintendo DS)"
readmeQualityOk: true
url: "https://github.com/FabLrc/dq9-rust"
homepage: "https://fablrc.github.io/dq9-rust/"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["dq9", "nds", "nds-game", "reimplementation", "rust"]
stars: 5
forks: 0
openIssues: 45
closedIssues: 20
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-04T14:18:33Z"
lastCommitAt: "2026-12-13T18:14:17Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "under_pressure"]
healthScore: 75
undervaluedScore: 48
maintainers: ["FabLrc"]
openGraphImageUrl: "https://opengraph.githubassets.com/7716131dde4a41d70dbf5e8c87c5c5abdf9f92bb527eaea558d8fbebafe81ee2/FabLrc/dq9-rust"
---

# DQ9 Rust

A Rust reimplementation of *Dragon Quest IX – Sentinels of the Starry Skies* (Nintendo DS) for
Windows, macOS, Linux and the Web, with the long-term goal of making the DS multiplayer
playable online. The game is reverse engineered and its assets are read from **your own ROM**;
no game data is included in this repository.

**[Try DQ9 Rust in your browser](https://fablrc.github.io/dq9-rust/?newgame=1)** — select
your own European ROM (`YDQP01`): the "New game" button becomes active once the ROM is read and
the game grabs the keyboard automatically. ROM and save files stay local: nothing is uploaded.
The demo is public, experimental and needs a recent browser with WebGPU or WebGL 2.

**Progress: 2.4%** of game functions ported (291 / 12,056), 2.9% of the code (76 KB / 2,505 KB).
Computed by `cargo dq9re coverage` from the `port:` markers in the code (definition in `docs/roadmap.md`).

---
repo: "bcan77/OpenGacha"
name: "OpenGacha"
description: "General-Purpose Asset Viewer& Extractor for Gacha Games, organised neatly for your viewing pleasure."
readmeQualityOk: true
url: "https://github.com/bcan77/OpenGacha"
language: "Python"
languages: ["Python", "C++", "Rust"]
languagePcts: [44, 32, 22]
topics: ["extractor", "hoyoverse", "zenlesszonezero", "gaming", "python3", "zzz", "honkai-star-rail", "hsr"]
stars: 11
forks: 2
openIssues: 2
closedIssues: 8
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-15T11:43:19Z"
lastCommitAt: "2026-12-28T16:15:03Z"
lastReleaseAt: "2026-11-25T15:48:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 85
undervaluedScore: 56
maintainers: ["bcan77"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1458740890/9d32ef90-c238-4ea9-8efb-3086769cbddd"
---

Browse encrypted game containers, inspect rigged models and animations on the GPU, play and decode Wwise audio,
    pull assets directly from official CDNs or Android devices, and export production-ready files powered by a shared,
    zero-.NET <strong>native Rust engine</strong> (<code>opengacha-rs</code>).

---

## Supported Games

OpenGacha uses a **single launcher with modular game studios** backed by one shared Rust binary (`opengacha-rs`). Each game keeps isolated settings, asset indexes, caches, and export folders.

        &nbsp;&nbsp;
        &nbsp;&nbsp;
        &nbsp;&nbsp;
        &nbsp;&nbsp;

Standard **UnityFS** bundles (`.unity3d`, `.bundle`, `.ab`) are also supported directly via `opengacha-rs --game unity`. New titles plug in through a `game_module.json` descriptor plus an adapter in `crates/og-core/src/games/<id>/`.

---

## Screenshots

---

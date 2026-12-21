---
repo: "bcan77/OpenGacha"
name: "OpenGacha"
description: "General-Purpose Asset Viewer& Extractor for Gacha Games, organised neatly for your viewing pleasure."
readmeQualityOk: true
url: "https://github.com/bcan77/OpenGacha"
language: "Python"
languages: ["Python"]
languagePcts: [77]
topics: ["extractor", "hoyoverse", "zenlesszonezero", "gaming", "python3", "zzz"]
stars: 11
forks: 2
openIssues: 2
closedIssues: 8
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-15T11:43:19Z"
lastCommitAt: "2026-12-21T14:43:11Z"
lastReleaseAt: "2026-11-25T15:48:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 85
undervaluedScore: 56
maintainers: ["bcan77"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1458740890/9d32ef90-c238-4ea9-8efb-3086769cbddd"
---

Browse, preview in native 3D, and export models, textures, audio, animations, maps, and game data.<br/>
    Built on a low-RAM <strong>Arknights: Endfield</strong> industrial-tactical UI and a shared, zero-dependency

---

## Supported Titles

OpenGacha is a **single launcher, many games** studio. Each title plugs in through a game module + shared native Rust engine, so every game gets its own isolated settings, catalog, and output folder.

        &nbsp;&nbsp;
        &nbsp;&nbsp;
        &nbsp;&nbsp;
        &nbsp;&nbsp;

**Generic UnityFS** (`unity`) is also 🟢 **available** today — inspect &amp; unpack standard `.unity3d` / `.bundle` / `.ab` bundles directly with `opengacha-rs --game unity`.

> **Engine vs. Studio:** "Engine-ready" profiles can be used today through the native CLI (`opengacha-rs --game <id> ...`) for containers the engine supports. Dedicated UI modules ship when a title graduates to **Available**.

Future game branches auto-register via `game_module.json` — drop in a module package and a `crates/og-core/src/games/<id>/` adapter and it appears in the launcher.

---

## Screenshots

---

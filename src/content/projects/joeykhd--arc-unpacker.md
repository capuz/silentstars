---
repo: "JoeyKhd/arc-unpacker"
name: "arc-unpacker"
description: "Installs FitGirl-style repacks (Inno Setup + FreeArc) 1.7x faster than their own installer on average (up to 5.6x), with byte-identical results"
readmeQualityOk: true
url: "https://github.com/JoeyKhd/arc-unpacker"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
topics: ["decompression", "egui", "fitgirl", "freearc", "game-installer", "inno-setup", "installer", "parallel", "pascal-script", "repack"]
stars: 21
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-24T13:10:34Z"
lastCommitAt: "2026-11-30T15:18:14Z"
lastReleaseAt: "2026-11-26T02:01:41Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 100
undervaluedScore: 50
maintainers: ["JoeyKhd", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4394e5f4905807d1131935e10e15fc617df3e10243d4663bfa9f04a0544eae7e/JoeyKhd/arc-unpacker"
---

# arc-unpacker

**Installs FitGirl-style repacks 1.8× faster than their own installer across 143 tested repacks (up to 5.6×), with byte-identical results.** It runs the installer's own install steps on a parallel engine, and checks every file while writing it.

**[→ Benchmarks: every game we tested, its own installer vs arc-unpack](https://joeykhd.github.io/arc-unpacker/)**

## Use it

1. Download **`arc-unpack-gui.exe`** from the [latest release](https://github.com/JoeyKhd/arc-unpacker/releases). It's a single file.
2. Run it. It asks for administrator rights, as repack installers do.
3. Drop the repack folder onto the window, pick the optional parts you want, and press **Install**.

**Add a bonus or language pack later:** untick the base game, choose the folder the game is installed in, and press **Add to installed game**. The main `.bin` files don't need to be there anymore. Works on games installed by arc-unpack or by the repack's own installer.

**Short on RAM?** Tick **Limit RAM to** and set how many GB the install may use. It's slower.

From a terminal: `arc-unpack install "<repack folder>" "<game folder>"`.

> Use it only on archives you have the right to extract.

---
repo: "JoeyKhd/arc-unpacker"
name: "arc-unpacker"
description: "Installs FitGirl-style repacks (Inno Setup + FreeArc) 1.7x faster than their own installer on average (up to 5.6x), with byte-identical results"
readmeQualityOk: true
url: "https://github.com/JoeyKhd/arc-unpacker"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
topics: ["decompression", "egui", "fitgirl", "freearc", "game-installer", "inno-setup", "installer", "parallel", "pascal-script", "repack"]
stars: 52
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-24T13:10:34Z"
lastCommitAt: "2026-12-03T02:55:40Z"
lastReleaseAt: "2026-11-26T02:01:41Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 100
undervaluedScore: 42
maintainers: ["JoeyKhd", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1aeeac9476bb76ff1c8e4533b43e7ff453d46ad6cb957b78bba494f6b362cbff/JoeyKhd/arc-unpacker"
---

**Installs FitGirl-style repacks 1.8× faster than their own installer across 167 tested repacks (up to 5.6×), with byte-identical results.** It runs the installer's own steps on a parallel engine and checks every file as it writes it.

## Install a repack

1. Download **`arc-unpack-gui.exe`** from the [latest release](https://github.com/JoeyKhd/arc-unpacker/releases/latest). It's a single file.
2. Run it. It asks for administrator rights, as repack installers do.
3. Drop the repack folder onto the window, tick the parts you want and press **Install**.

- **Add a bonus or language pack later:** untick the base game, set **To** to the game's folder and press **Add to installed game**. The main `.bin` files needn't be there any more, and it works whichever installer put the game there.
- **Short on RAM:** tick **Limit RAM to** and set how many GB the install may use. It's slower.
- **From a terminal:** `arc-unpack install "<repack>" "<folder>"`. `arc-unpack script "<repack>"` lists every step a repack takes, without installing it.

> Use it only on archives you have the right to extract.

---
repo: "Lordsouth/psx-recomp-port"
name: "psx-recomp-port"
description: "Digimon World recompiled for PC, with Digimon World 1.5 as a mod"
readmeQualityOk: true
url: "https://github.com/Lordsouth/psx-recomp-port"
language: "Python"
languages: ["Python", "C++"]
languagePcts: [64, 29]
stars: 8
forks: 1
openIssues: 5
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 7
createdAt: "2026-10-30T16:58:35Z"
lastCommitAt: "2026-12-14T05:37:39Z"
lastReleaseAt: "2026-12-09T15:15:54Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 80
undervaluedScore: 45
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/8f936a26cbe15a7706c9737da393f86a2b58c9636a622b5e890965e564676b10/Lordsouth/psx-recomp-port"
---

# Digimon World — Recompiled

**Digimon World** running natively on your PC. Not an emulator: the game's code
is translated into a real Windows program, so you get widescreen, sharp
high-resolution rendering, save states, rewind, and a mod menu.

### Getting it

Check the [Releases](https://github.com/Lordsouth/psx-recomp-port/releases)
page for a setup package (`digimon-world-*-windows-x64.zip`). If none is attached,
build one yourself — see [DEVELOPING.md](https://github.com/Lordsouth/psx-recomp-port/blob/HEAD/DEVELOPING.md).

Either way there is **no playable download**: the port is generated from your
own disc, on your machine. The game itself is never distributed here. The one
optional extra, the [HD Backdrops](#hd-backdrops-optional-download) art pack, is
a separate download.

---

## Before you start

**A Windows PC.** 64-bit.

**Python 3.** If you don't have it: [python.org/downloads](https://www.python.org/downloads/).
Run the installer and **tick "Add Python to PATH"** on the first screen — this
matters, the setup won't find it otherwise.

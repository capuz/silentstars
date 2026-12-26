---
repo: "RetroPortingToolKit/nesrecomp"
name: "nesrecomp"
description: "NES game static recompiler ecosystem · Part of the R.A.I.D. community"
readmeQualityOk: true
url: "https://github.com/RetroPortingToolKit/nesrecomp"
homepage: "https://discord.gg/Ad9BwSzctP"
language: "C"
languages: ["C", "C++"]
languagePcts: [55, 28]
stars: 167
forks: 37
openIssues: 1
closedIssues: 6
watchers: 5
contributors: 15
recentReleases: 5
createdAt: "2026-03-14T19:27:30Z"
lastCommitAt: "2026-12-26T23:41:36Z"
lastReleaseAt: "2026-11-01T02:40:14Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 96
undervaluedScore: 43
maintainers: ["mstan", "ArthurReboulSalze", "SirL0LL0"]
openGraphImageUrl: "https://opengraph.githubassets.com/24b5665f916a194872c0431596e383df479f5d0ae9749eb7e61bd42a961f6b6d/RetroPortingToolKit/nesrecomp"
---

# NESRecomp

> ℹ️ **Note from mstan:** This repo and I are now part of [RetroPortingToolkit](https://retroportingtoolkit.com/). I remain a primary maintainer of nesrecomp alongside the team. [More info](https://1379.tech/forming-a-collective-retro-porting-toolkit/).

**A beta static-recompilation framework for NES and Famicom games.**
NESRecomp translates 6502 code into native C and supplies the PPU, APU,
mapper, input and save systems around it. Each port integrates and validates
its own cartridge revision.

**Famicom Disk System support lives in [fdsrecomp](https://github.com/mstan/fdsrecomp).**
That separate engine uses nesrecomp as a submodule for shared NES hardware,
compilation and host code. Start there for FDS disk-image projects.

The ecosystem includes **four-player Mario co-op with rollback netplay,
adaptive ultrawide views, optional voxel presentation, runtime translations
and modern controller support**. Features are title-specific, and the
framework's beta status does not make every game or mod complete.

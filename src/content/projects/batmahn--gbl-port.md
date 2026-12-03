---
repo: "BatMahn/GBL-Port"
name: "GBL-Port"
description: "Native port of MechWarrior 2: Ghost Bear's Legacy"
readmeQualityOk: true
url: "https://github.com/BatMahn/GBL-Port"
language: "C"
languages: ["C"]
languagePcts: [97]
stars: 15
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-21T18:13:53Z"
lastCommitAt: "2026-12-03T02:57:58Z"
lastReleaseAt: "2026-11-05T03:13:39Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 88
undervaluedScore: 45
maintainers: ["BatMahn"]
openGraphImageUrl: "https://opengraph.githubassets.com/8585a0b6e2141ea22744e5833041da4cdbadf35181bd236597e3239636f94acc/BatMahn/GBL-Port"
---

# MechWarrior 2: Ghost Bear's Legacy (DOS, 1995) - native port

A native 64-bit reimplementation (with a 32-bit legacy build for Windows XP-era PCs in progress) of **MechWarrior 2: Ghost Bear's Legacy**, the 1995 expansion, rebuilt from the
original disc's `GBL\MW2SHELL.EXE` and `GBL\MW2.EXE`. Portable C99 with SDL3, drawn through SDL3's GPU API (Direct3D 12
or Vulkan on Windows, Vulkan on Linux, Metal on macOS); builds on macOS, Linux and Windows. You need your own copy of the game (see "Setting up the game folder").

As on DOS, Ghost Bear's Legacy is its own program: `gbl`.

## Status (1.0.11, 2026-11-30)
Complete and playable from start to finish: all 22 campaign missions, the Combat Simulator and the Mech Lab. Tagged
releases (`v*`) are built by GitHub Actions: a macOS app (Apple Silicon), a Linux tarball (x86_64, SDL3 included), a
Fedora RPM and a Windows zip. Or build from source (below).

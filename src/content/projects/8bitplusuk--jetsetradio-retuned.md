---
repo: "8bitplusUK/JetSetRadio-Retuned"
name: "JetSetRadio-Retuned"
description: "Jet Set Retuned: Fan recompilation of Jet Set Radio For Windows (and Linux WIP)"
readmeQualityOk: true
url: "https://github.com/8bitplusUK/JetSetRadio-Retuned"
homepage: "https://www.8bitplus.co.uk"
language: "C++"
languages: ["C++"]
languagePcts: [86]
stars: 27
forks: 0
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-12-21T15:42:30Z"
lastCommitAt: "2026-12-29T22:51:56Z"
lastReleaseAt: "2026-12-29T22:52:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 29
maintainers: ["8bitplusUK", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/c9c761d6edccccc33a8d4f194cd03577d0b8aad6964816e0b81655eaa0335ee4/8bitplusUK/JetSetRadio-Retuned"
---

# Jet Set Radio Retuned: native Windows recompilation

Brought to you by **8bitplus** ([www.8bitplus.co.uk](https://www.8bitplus.co.uk)).

**Version 1.2.0**: City Explore, your own pictures as graffiti, Redraw 60, four languages, choice of graphics card. See [CHANGELOG.md](https://github.com/8bitplusUK/JetSetRadio-Retuned/blob/HEAD/CHANGELOG.md) and
[the release notes](https://github.com/8bitplusUK/JetSetRadio-Retuned/blob/HEAD/docs/releases/1.2.0.md).

A static recompilation of the Sega Dreamcast game *Jet Set Radio* (Europe, MK-5105850) to a native
Windows program, built with [dreamcomp](https://github.com/8bitplusUK/JetSetRadio-Retuned/blob/HEAD/dreamcomp/README.md) on
[dream-recomp](https://github.com/phobos665/dream-recomp). The game's SH-4 machine code is
translated into C++. The console's hardware is emulated: the PowerVR2 graphics run on Vulkan, and
the AICA sound chip is emulated too.

**This repository contains no game data.** You need your own copy of the disc, dumped to a
`.gdi` image. The installer reads the game's program from that image and compiles it on your
machine. Nothing from the disc leaves your computer or goes into this repository.

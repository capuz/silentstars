---
repo: "andusro5-sketch/flimbos-quest-recomp"
name: "flimbos-quest-recomp"
description: "Native PC port of Flimbo's Quest (C64, 1990): cycle-exact C64 core running your own original cassette, SDL2/reSID, widescreen, controller support. No game data included."
readmeQualityOk: true
url: "https://github.com/andusro5-sketch/flimbos-quest-recomp"
language: "C"
languages: ["C"]
languagePcts: [84]
topics: ["c64", "commodore-64", "game-port", "recomplauncher", "resid", "retro-gaming", "sdl2", "widescreen"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-06T17:21:41Z"
lastCommitAt: "2026-12-20T14:53:55Z"
lastReleaseAt: "2026-12-08T06:46:46Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 49
maintainers: ["claude", "andusro5-sketch"]
openGraphImageUrl: "https://opengraph.githubassets.com/e056feff370e058951886c975f674ed139ec2d275c691a102f16cd824a6e5ed5/andusro5-sketch/flimbos-quest-recomp"
---

# Flimbo's Quest — native PC port

An unofficial native Windows/Linux port of **Flimbo's Quest** (System 3, 1990; C64 version by Laurens van der
Donk, music by Johannes Bjerregaard, loader music by Reyn Ouwehand).

> **This repository contains no game data.** You need your own copy of the original cassette.
> The port reads what it needs from your two `.tap` images the first time you run it.

- **Exact:** the game runs on a cycle-exact C64 core, so it plays exactly like the 1990 tape. A static
  recompiler can also turn the game's 6502 code into C that performs every bus cycle the original does
  (verified byte for byte); that generated code is made from your own copy and is not published here.
- **Sound:** reSID, the reference SID chip emulation (6581 or 8580).
- **Modern controls:** any controller or keyboard, jump on a button, remappable in `flimbo.ini`.
- **Widescreen** 16:9 (on/off), enemies shown across the whole wider view, with a wider status panel — the game itself is unchanged.

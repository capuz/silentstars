---
repo: "CapsLock4284/DonPachi-Recomp"
name: "DonPachi-Recomp"
description: "A recomp of the original DonPachi"
readmeQualityOk: true
url: "https://github.com/CapsLock4284/DonPachi-Recomp"
language: "C"
languages: ["C"]
languagePcts: [79]
stars: 38
forks: 2
openIssues: 0
closedIssues: 8
watchers: 2
contributors: 1
recentReleases: 10
createdAt: "2026-11-09T16:52:32Z"
lastCommitAt: "2026-12-04T04:35:42Z"
lastReleaseAt: "2026-11-19T02:15:59Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 45
maintainers: ["CapsLock4284"]
openGraphImageUrl: "https://opengraph.githubassets.com/5fbc581312a97a01b4c92cd3f30f1a9e0fdccfb8c8949ce5528e9346ef5fb852/CapsLock4284/DonPachi-Recomp"
---

# DonPachi Recomp

*A huge thank you to [cheviman](https://github.com/cheviman), author of
[arcade-decomp](https://github.com/cheviman/arcade-decomp): without it, this project would never have started.*

A native Windows and Linux port of Cave's 1995 arcade shooter **DonPachi** (US version), made by decompiling the
arcade board's 68000 program into C and running it on a model of the Cave hardware. No emulator: the game's own logic
runs natively, frame for frame the same as the arcade original.

**This repository contains no game data.** You need your own copy of the arcade ROM set (MAME's `donpachi.zip`).
The game reads its graphics, sound and data from it.

## The arcade's slowdown, exactly

In DonPachi, slowdown is part of the game. When the screen fills with bullets, the board's 16 MHz 68000 can't finish
a frame's work before the screen refreshes, so the game waits a frame and everything slows for a moment. Players
lean on it to thread the densest patterns, and the boss fights feel different without it.

A native port normally runs the game's code in no time at all, so it never slows down. DonPachi Recomp puts the
slowdown back the way the board makes it:

---
repo: "CapsLock4284/DoDonPachi-Recomp"
name: "DoDonPachi-Recomp"
description: "Recomp of DoDonPachi from the Arcade to C"
readmeQualityOk: true
url: "https://github.com/CapsLock4284/DoDonPachi-Recomp"
language: "C"
languages: ["C"]
languagePcts: [78]
stars: 41
forks: 2
openIssues: 0
closedIssues: 8
watchers: 2
contributors: 2
recentReleases: 10
createdAt: "2026-11-15T21:42:07Z"
lastCommitAt: "2026-12-04T04:36:29Z"
lastReleaseAt: "2026-11-28T20:42:08Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 44
maintainers: ["CapsLock4284", "moopa"]
openGraphImageUrl: "https://opengraph.githubassets.com/4a067cd0983784909b6967ae5e4eeec67df5eaac04bac7879a694f50c82c8e47/CapsLock4284/DoDonPachi-Recomp"
---

# DoDonPachi Recomp

A native PC port of **DoDonPachi** (Cave, 1997), the arcade shooter, made by translating the arcade board's
68000 program into C ahead of time and running it on [Cave68kSDK](https://github.com/CapsLock4284/Cave68kSDK),
a model of Cave's 68000 board. It is the second game of the family, after
[DonPachi Recomp](https://github.com/CapsLock4284/DonPachi-Recomp), and uses the same tools.

**Status: early, playable.** The whole program translates to C, builds on Cave68kSDK and plays in a window with
its sound, and it runs exactly as the original does on MAME's 68000 core, slowdown and all (checked frame by frame
over 150,000 VBLANKs). The window port is DonPachi Recomp's, cut down for now: its options menu (Escape, or the
gamepad's View button), a main menu with training, replays, achievements and statistics, high scores kept, and its
own side panels.

You need your own ROM set: MAME's `ddonpach` (International, Master Ver. 97/02/05) or its Japanese clone
`ddonpachj`. No ROMs, and nothing extracted from them, are part of this repository.

---
repo: "cheviman/outrunners-decomp"
name: "outrunners-decomp"
description: "OutRunners (Sega, 1992, System Multi 32) decompiled into native C, checked frame by frame against MAME. Bring your own ROM."
readmeQualityOk: true
url: "https://github.com/cheviman/outrunners-decomp"
language: "C"
languages: ["C"]
languagePcts: [88]
stars: 14
forks: 1
openIssues: 2
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-10-20T01:32:44Z"
lastCommitAt: "2026-11-30T15:21:06Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 76
undervaluedScore: 37
maintainers: ["cheviman"]
openGraphImageUrl: "https://opengraph.githubassets.com/494b33b117019f56a287927733a8651cfc944ac8f6302754cb487fb87bd312b7/cheviman/outrunners-decomp"
fundingLinks: ["GITHUB:https://github.com/cheviman"]
---

# OutRunners — decompilation

A reconstruction of Sega's 1992 arcade game *OutRunners* (Sega System Multi 32) into platform-agnostic C,
not an emulator, following the method of
[segasonic-decomp](https://github.com/cheviman/segasonic-decomp): the game's program decompiled one
function at a time, checked frame by frame against MAME in picture and sound.

**Work in progress.** This repository will contain no game data. As with
[n64decomp/sm64](https://github.com/n64decomp/sm64), you bring your own ROM set (MAME's `orunners`), and
the tools verify it, extract the assets and build your own executable.

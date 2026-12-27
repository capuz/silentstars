---
repo: "iHaiDeeZ/GoW-Ascension-PS5"
name: "GoW-Ascension-PS5"
description: "God of War: Ascension static recompilation for the PS5 - source only, built from your own disc"
readmeQualityOk: true
url: "https://github.com/iHaiDeeZ/GoW-Ascension-PS5"
language: "C"
languages: ["C"]
languagePcts: [70]
topics: ["god-of-war", "ps5", "ps5-homebrew", "static-recompilation"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-26T10:04:26Z"
lastCommitAt: "2026-12-27T09:01:02Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 77
undervaluedScore: 46
maintainers: ["iHaiDeeZ", "bc160201983"]
openGraphImageUrl: "https://opengraph.githubassets.com/63027862a77b60b27b1a935b60b3e55c97060024ab0caa7e880fc26490eeac36/iHaiDeeZ/GoW-Ascension-PS5"
---

---

## Overview

This is a port of the PS3 game **God of War: Ascension** to jailbroken PS5 consoles, built on
**[BilalReloaded's PC port](https://github.com/bc160201983/GoW-Ascension-Recomp)**, a *static
recompilation*. It is not a general PS3 emulator: tools translate this one game's PowerPC (PPU) and SPU
machine code into C and C++ ahead of time, a runtime (ps3kit) stands in for the PS3's system libraries,
and a Direct3D 12 renderer draws the RSX graphics work. On the PS5, Direct3D 12 runs through vkd3d and
Mesa's RADV Vulkan driver, from
[mihawk-99's PS5_Vulkan](https://github.com/mihawk-99/PS5_Vulkan).

> **Important**
>
> **No game code, no game data and no ready-made build are in this repository.** You need **your own copy**
> of the game (the US disc, BCUS98232 1.00) and you translate it yourself with the steps below. What the
> steps make comes from the game: never share it.

It is the PS5 half of [GoW-Ascension-PS4](https://github.com/iHaiDeeZ/GoW-Ascension-PS4). The PS4 turned
out to be too slow for this game; the PS5 is not.

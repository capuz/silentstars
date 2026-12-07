---
repo: "robbe1912/motorstorm-mv-recomp"
name: "motorstorm-mv-recomp"
description: "Source-only tooling for an experimental native Windows MotorStorm Monument Valley recompilation. Users supply their own game files."
readmeQualityOk: true
url: "https://github.com/robbe1912/motorstorm-mv-recomp"
language: "C"
languages: ["C", "Python"]
languagePcts: [57, 34]
stars: 12
forks: 3
openIssues: 103
closedIssues: 100
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-10-10T21:36:19Z"
lastCommitAt: "2026-12-07T12:34:16Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 88
undervaluedScore: 44
maintainers: ["robbe1912", "HammerD72"]
openGraphImageUrl: "https://opengraph.githubassets.com/63a087a1ddcdabbe7e427f1014298c7f0bf702114967b6fc80925b83f42d04ec/robbe1912/motorstorm-mv-recomp"
discussionCount: 1
---

# MotorStorm Monument Valley native recompilation tooling

Work in progress: Windows runner, translation tools, a modified [ps3recomp](https://github.com/sp00nznet/ps3recomp) runtime and growing handwritten native x86 game operations for MotorStorm 1. This repository distributes source glue and documentation; game binaries, assets, firmware, generated guest code, keys, saves and captures stay local.

## Current status and measured framerate

- **Test host:** AMD Ryzen 5 5600X (6 cores / 12 threads) and NVIDIA GeForce RTX 3080, Windows 11, 1280×720 D3D12.
- **Measured in-race speed:** **51.6 FPS** at the race start (`19.17 ms` median frame time, `51.63 ± 0.27` FPS over 4 runs on build `a924743b6cc3` with `--native-policy-pass`, 6 SPURS lanes, zero unresolved indirect calls). The same build without the option gives 46.2 FPS (`21.53 ms`) in one alternating chain. Before that, the PPU tree lifted with the current lifter gave 48.9 FPS (`20.19 ms`) against 45.6 FPS (`21.78 ms`) for the tree before it.
- **Scope note:** Automated menu replay enters the race with idle race input. A full multi-lap player-driven race at target speed has **not** been demonstrated yet.

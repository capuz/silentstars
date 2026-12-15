---
repo: "Producdevity/lm-linux-arm-port"
name: "lm-linux-arm-port"
description: "Luigi's Mansion port for Linux ARM handhelds, built on gc-recomp and Starlet"
readmeQualityOk: true
url: "https://github.com/Producdevity/lm-linux-arm-port"
language: "C++"
languages: ["C++"]
languagePcts: [86]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-11-12T13:21:36Z"
lastCommitAt: "2026-12-15T10:04:55Z"
lastReleaseAt: "2026-12-13T19:45:51Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 55
maintainers: ["Producdevity"]
openGraphImageUrl: "https://opengraph.githubassets.com/81947408635b74b2e85fcb0e547bf98e1df854a8120a3f747aaba9c45d6a9b78/Producdevity/lm-linux-arm-port"
---

# Luigi's Mansion Linux ARM

Luigi's Mansion running natively on Linux ARM handhelds through
[PortMaster](https://portmaster.games). No emulator: on first launch
[gekko-recomp](https://github.com/Producdevity/gekko-recomp) translates the game's
PowerPC code from your own disc into native AArch64 code and keeps it on the
device. [Starlet](https://github.com/Producdevity/starlet) draws the game and
reads the disc.

You need your own copy of the game: USA (`GLME01`, revision 0) as an ISO, GCM
or RVZ image. Install steps and controls are in the
[package README](https://github.com/Producdevity/lm-linux-arm-port/blob/HEAD/packaging/ports/luigismansion/README.md).

This is an unofficial fan project, not affiliated with Nintendo.

## Status

Playable on Allwinner H700 handhelds under muOS and KNULLI, and it has booted
on ROCKNIX and on AmberELEC (R36S). Scripted runs get through Boolossus into
Area 4 with saves made by the game. King Boo hasn't been reached yet.

The game runs at 30 fps on the console. On an RG35XX-H the foyer runs at
26-30 fps and the busiest 1F rooms drop to about 23.

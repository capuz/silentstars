---
repo: "Thor110/WoWRevived"
name: "WoWRevived"
description: "Revival of the classic RAGE game Jeff Wayne's 'The War Of The Worlds'"
readmeQualityOk: true
url: "https://github.com/Thor110/WoWRevived"
language: "C++"
languages: ["C++"]
languagePcts: [84]
stars: 30
forks: 2
openIssues: 0
closedIssues: 4
watchers: 6
contributors: 2
recentReleases: 0
createdAt: "2025-05-11T12:12:05Z"
lastCommitAt: "2026-12-04T19:53:53Z"
lastReleaseAt: "2026-03-30T03:57:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 58
maintainers: ["Thor110"]
openGraphImageUrl: "https://opengraph.githubassets.com/b2e9d782221fa28e49bf216c4a273a4dd1354e18574088b05effc04cb994fa58/Thor110/WoWRevived"
---

# WoW Revived

The definitive preservation patch and revival project for the classic Rage Software game Jeff Wayne's 'The War Of The Worlds' released in 1998.

**NEW : WoWEngine** - the game's engine rebuilt from the ground up in modern C++ and SDL3, natively for Windows, macOS and Linux. It runs on the original disc files, aims to play exactly like the original, and includes all of the features and file fixes made for WoWRevived, plus a Modern Options menu with battle zoom, HUD scaling, group keys, more save slots and more. See [Decomp/Recomp - WoWEngine](#decomprecomp---wowengine) below.

**The state space** - how many earths and maps there are to make: about **10^218,221** within the original game's limits ( every one playable by the original executable ) and about **10^218,568** within WoW Engine's. The original's frame is the lens; WoW Engine opens it up and folds back into it. ( Counted by `wowdump --statespace` and shown on the earth editor's Files menu; WoWEngine/docs/STATESPACE.md "The earths' space"; the chart below, and every digit of both numbers in [WoWEngine/docs/statespace](https://github.com/Thor110/WoWRevived/blob/HEAD/WoWEngine/docs/statespace). )

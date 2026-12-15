---
repo: "baritonomarchetto/Whirlwind"
name: "Whirlwind"
description: "PC-to-JAMMA interface for arcade cabinets based on Raspberry Pi Pico"
readmeQualityOk: true
url: "https://github.com/baritonomarchetto/Whirlwind"
language: "C++"
languages: ["C++"]
languagePcts: [100]
stars: 13
forks: 2
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2022-11-21T08:16:42Z"
lastCommitAt: "2026-12-15T15:07:39Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 55
undervaluedScore: 35
maintainers: ["baritonomarchetto"]
openGraphImageUrl: "https://opengraph.githubassets.com/43e560eba6ce071fde39615ceefb80f1d8d1fce2a6d3633210049e4fc02abca8/baritonomarchetto/Whirlwind"
---

# Whirlwind
PC-to-JAMMA interface for arcade cabinets based on Raspberry Pi Pico.

This repo hosts two version of this project: 

- V1 adopts THT components (with the exception of the video amp IC, which is available in SMD-only package) and simplified sync composition circuit and level-shifting. [HERE](https://www.instructables.com/Whirlwind-PC-to-JAMMA-Arcade-Cabinet-Interface/) an Instructable with all details.

- V3 has most components in SMD form. The sync composition circuit is more robust (based on XOR logic) and level shifting done the pro way (dedicated buffer).

**These two versions share the same firmware.**

*What about V2? It has been designed, but never realized. It was similar to V1, but with XOR sync composition circuit.*

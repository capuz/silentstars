---
repo: "FirebirdTA01/PS3DK"
name: "PS3DK"
description: "Modern open-source PlayStation 3 SDK — newer GCC, binutils, and newlib replacing the older  ps3dev baseline, with up to C++23 on both the PPU and SPU"
readmeQualityOk: true
url: "https://github.com/FirebirdTA01/PS3DK"
language: "C"
languages: ["C"]
languagePcts: [42]
stars: 37
forks: 6
openIssues: 12
closedIssues: 13
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-04-17T06:41:35Z"
lastCommitAt: "2026-12-16T16:19:45Z"
lastReleaseAt: "2026-05-30T04:05:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 40
maintainers: ["FirebirdTA01", "HunterBowTen"]
openGraphImageUrl: "https://opengraph.githubassets.com/cf80415f09a02a54e4212f62e3c661a2234a540b502afba00983776491dfc96d/FirebirdTA01/PS3DK"
---

# PS3 Custom Toolchain

A modern, open-source toolchain and SDK for the PlayStation 3. It is C++17-first on both the PowerPC 64 PPU and the Synergistic Processing Units (SPU), with GCC 16.1.0 on both PPU and SPU (the SPU backend is forward-ported from GCC 9.5.0, the last release that carried it). The PPU compiler builds C++ as GNU C++17 by default; C++20 and C++23 are one `-std=` option away.

The SDK now has its own runtime, native cell-style headers, NID/FNID-driven stub archives, fragment-shader tooling, and CMake sample flow. PSL1GHT remains a supported front-end for existing homebrew, while new code can use either PSL1GHT-style or cell-style APIs against the same installed runtime.

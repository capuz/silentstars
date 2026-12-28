---
repo: "j3tm0t0/yac68k"
name: "yac68k"
description: "A cycle-counting MC68000 CPU core in C++ (MIT), made to be embedded in emulators as a git submodule"
readmeQualityOk: true
url: "https://github.com/j3tm0t0/yac68k"
language: "C++"
languages: ["C++"]
languagePcts: [84]
stars: 5
forks: 2
openIssues: 7
closedIssues: 115
watchers: 1
contributors: 2
recentReleases: 5
createdAt: "2026-12-23T01:59:18Z"
lastCommitAt: "2026-12-28T11:16:12Z"
lastReleaseAt: "2026-12-27T21:36:56Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 68
maintainers: ["j3tm0t0"]
openGraphImageUrl: "https://opengraph.githubassets.com/737d76175c575aec110abb65b1e156c65b4eb8e3c902024cc41b44dc610b8e18/j3tm0t0/yac68k"
---

# yac68k

A cycle-counting MC68000 CPU core in C++11, for use in emulators. MIT license.

Status: 1.3: the MC68000; in builds with their CMake options (off by default, [CPU model](#cpu-model)) the MC68010
([docs/m68010.md](https://github.com/j3tm0t0/yac68k/blob/HEAD/docs/m68010.md)), the MC68020 and MC68EC020, the MC68030 and MC68EC030, the MC68040, MC68LC040 and
MC68EC040, and the MC68060, MC68LC060 and MC68EC060 ([MC68020](#mc68020) to [MC68060](#mc68060)); the MC68881 and
MC68882 as a memory-mapped peripheral ([docs/fpu.md](https://github.com/j3tm0t0/yac68k/blob/HEAD/docs/fpu.md)). The API follows the rules in
[docs/compatibility.md](https://github.com/j3tm0t0/yac68k/blob/HEAD/docs/compatibility.md). Changes are listed in [CHANGELOG.md](https://github.com/j3tm0t0/yac68k/blob/HEAD/CHANGELOG.md).

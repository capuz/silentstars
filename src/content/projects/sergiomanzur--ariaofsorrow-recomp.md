---
repo: "sergiomanzur/ariaOfSorrow-recomp"
name: "ariaOfSorrow-recomp"
description: "AI-driven static recompilation of Castlevania: Aria of Sorrow (USA) into a native PC executable"
readmeQualityOk: true
url: "https://github.com/sergiomanzur/ariaOfSorrow-recomp"
language: "C++"
languages: ["C++", "Java"]
languagePcts: [68, 22]
stars: 11
forks: 3
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-08T14:32:50Z"
lastCommitAt: "2026-12-04T04:43:04Z"
status: "thriving"
tags: []
healthScore: 54
undervaluedScore: 19
maintainers: ["sergiomanzur"]
openGraphImageUrl: "https://opengraph.githubassets.com/2829d99c94c4384659cea49420f0aaa36e72db15062d78688556893d8debbaf8/sergiomanzur/ariaOfSorrow-recomp"
---

# AriaRecomp

A native PC port of **Castlevania: Aria of Sorrow (USA)** built by **static recompilation**: instead of emulating a Game Boy Advance at runtime, a tool translates the game's own ARM7TDMI machine code, function by function, into native C++ once, ahead of time. The result links into an ordinary executable that runs the game directly on your CPU — no BIOS to dump, no ROM bytes embedded anywhere in this repository.

**Recompilation Status**: Full static ahead-of-time (AOT) recompilation has been completed and verified across all gameplay modes (Soma Campaign, Julius Belmont Mode, Boss Rush Mode, and Endings/Staff Roll). Runtime misses and interpreted instructions have been driven to **zero** (0). See [Recompilation coverage](#recompilation-coverage) for the full measurements and phase breakdown.

**This project is almost entirely AI-driven.** The recompilation pipeline, the runtime engine, the in-game overlay, and every fix and feature described below were built and debugged by an AI coding agent working from the original ROM's reverse-engineered symbol map, with a human reviewing and directing the work.

---

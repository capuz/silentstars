---
repo: "smokingonthatgeorgebush/morrowind-decomp"
name: "morrowind-decomp"
description: "Matching decompilation of The Elder Scrolls III: Morrowind GOTY (Morrowind.exe 1.6.1820) - C++ rebuilt function by function until Visual C++ 6.0 produces byte-identical code. Bring your own copy."
readmeQualityOk: true
url: "https://github.com/smokingonthatgeorgebush/morrowind-decomp"
homepage: "https://smokingonthatgeorgebush.github.io/morrowind-decomp/"
language: "C++"
languages: ["C++", "C"]
languagePcts: [75, 20]
topics: ["bethesda", "cpp", "decomp", "decompilation", "decompiler", "elder-scrolls", "game-preservation", "gamebryo", "matching-decompilation", "morrowind"]
stars: 9
forks: 1
openIssues: 3
closedIssues: 409
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-11-30T07:53:57Z"
lastCommitAt: "2026-12-29T10:26:13Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 100
undervaluedScore: 56
maintainers: ["smokingonthatgeorgebush", "Artificial-Sweetener"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1477536972/63c75187-27b4-4ec6-ae1d-a0aad03cf0b2"
---

# Morrowind Decompilation (TES3 decomp)

A **matching decompilation of The Elder Scrolls III: Morrowind**, Game of the Year Edition (`Morrowind.exe` version **1.6.1820**, with Tribunal and Bloodmoon).
The game's C++ source is rebuilt one function at a time, and a function counts only when **Visual C++ 6.0 compiles it to exactly the same bytes** as the original executable.

**Progress page and scoreboard:** https://smokingonthatgeorgebush.github.io/morrowind-decomp/

> This repository contains no game files, assets or executables, and never will.
> You need your own copy of Morrowind GOTY to check anything.

## Status

The groundwork is done: the compilers and flags are confirmed, the executable is mapped into functions and source files, zlib and libpng are finished, and the largest function in the executable matches. Rebuilding the rest of the game code is the main work now:

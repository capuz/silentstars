---
repo: "jaenster/redivivus"
name: "redivivus"
description: "Diablo II (Diablo 2) 1.14d decompilation: the shipped Game.exe recovered as C++ source that builds. Not a reimplementation."
readmeQualityOk: true
url: "https://github.com/jaenster/redivivus"
homepage: "https://redivivus.app"
language: "C++"
languages: ["C++"]
languagePcts: [92]
topics: ["blizzard", "cpp", "decompilation", "diablo-2", "diablo-ii", "game-preservation", "ghidra", "lord-of-destruction", "matching-decompilation", "reverse-engineering"]
stars: 88
forks: 33
openIssues: 98
closedIssues: 815
watchers: 4
contributors: 14
recentReleases: 0
createdAt: "2026-10-23T14:05:00Z"
lastCommitAt: "2026-12-02T09:28:44Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 38
maintainers: ["jaenster"]
openGraphImageUrl: "https://opengraph.githubassets.com/a579cf924f5d6d69b05ae35326c29a17a5490b51d6aea911f9a910278e3d7711/jaenster/redivivus"
---

# Redivivus

Diablo II: Lord of Destruction 1.14d, reverse-engineered into C++ that builds and runs.

At this commit (Ghidra database v2139):

- Builds strict (`-std=c++17`, no `-fpermissive`) and links with no undefined symbol.
- Single player works. A full playthrough has been completed on the Visual C++ 2005 build.
- Functions whose machine code is identical to 1.14d, compiled with Visual C++ 2005 SP1: 13,774 of 14,901 (92.4%), of which 3,205 hand-written.
- Code bytes identical: 2,120,767 of 2,612,809 (81.17%).
- Initialised data identical (tables, globals, initialisers): 342,236 of 345,098 bytes (99.17%), 1,716 of 1,951 symbols.
- A 64-bit build links (mingw x86-64, strict); its dedicated server loads the game data and shuts down cleanly under Wine. 7 pointer-width casts left, from 7,955.
- The game server is also a library with a C API (`redivivus_server`, [docs/server-api.md](https://github.com/jaenster/redivivus/blob/HEAD/docs/server-api.md)): a host brings its own realm through callbacks. Built for Linux, macOS and Windows (mingw); the Linux tarball ships the header, the libraries and a pkg-config file.

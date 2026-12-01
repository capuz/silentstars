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
stars: 84
forks: 31
openIssues: 98
closedIssues: 815
watchers: 4
contributors: 14
recentReleases: 0
createdAt: "2026-10-23T14:05:00Z"
lastCommitAt: "2026-12-01T09:08:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 38
maintainers: ["jaenster"]
openGraphImageUrl: "https://opengraph.githubassets.com/42ea85cf36a197a23790a2a4d5c0b0688ae6ef1181a0792060db953ab4245b5d/jaenster/redivivus"
---

# Redivivus

Diablo II: Lord of Destruction 1.14d, reverse-engineered into C++ that builds and runs.

At this commit (Ghidra database v2139):

- Builds strict (`-std=c++17`, no `-fpermissive`) and links with no undefined symbol.
- Single player works. A full playthrough has been completed on the Visual C++ 2005 build.
- Functions whose machine code is identical to 1.14d, compiled with Visual C++ 2005 SP1: 13,357 of 14,900 (89.6%), of which 3,205 hand-written.
- Code bytes identical: 1,985,241 of 2,612,801 (75.98%).
- Initialised data identical (tables, globals, initialisers): 342,236 of 345,098 bytes (99.17%), 1,716 of 1,951 symbols.
- A 64-bit build links (mingw x86-64, strict); its dedicated server loads the game data and shuts down cleanly under Wine. 7 pointer-width casts left, from 7,955.
- The game server is also a library with a C API (`redivivus_server`, [docs/server-api.md](https://github.com/jaenster/redivivus/blob/HEAD/docs/server-api.md)): a host brings its own realm through callbacks. Built for Linux, macOS and Windows (mingw); the Linux tarball ships the header, the libraries and a pkg-config file.

---
repo: "jaenster/redivivus"
name: "redivivus"
description: "Diablo II (Diablo 2) 1.14d decompilation: the shipped Game.exe recovered as C++ source that builds. Not a reimplementation."
readmeQualityOk: true
url: "https://github.com/jaenster/redivivus"
homepage: "https://redivivus.app"
language: "C++"
languages: ["C++"]
languagePcts: [96]
topics: ["blizzard", "cpp", "decompilation", "diablo-2", "diablo-ii", "game-preservation", "ghidra", "lord-of-destruction", "matching-decompilation", "reverse-engineering"]
stars: 120
forks: 51
openIssues: 2
closedIssues: 915
watchers: 3
contributors: 18
recentReleases: 1
createdAt: "2026-10-23T14:05:00Z"
lastCommitAt: "2026-12-22T20:08:40Z"
lastReleaseAt: "2026-12-12T22:43:15Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 39
maintainers: ["jaenster"]
openGraphImageUrl: "https://opengraph.githubassets.com/471f5a95677bc6bd74cb983bd4619d7396a5a7fd2adea2d5c32137afa10f7ac2/jaenster/redivivus"
---

# Redivivus

Redivivus is Diablo II: Lord of Destruction 1.14d recovered as C++ source that builds. It is
not a remake or a lookalike engine: it is the shipped 1.14d program, reverse-engineered function
by function and rebuilt, so the game logic is the original's. On top of that it runs on systems
the original never did, and its game server can run on its own.

It is a single-player project, made to study and preserve the game. Online play on
Battle.net is outside its scope.

**Bring your own game.** This repository contains no game data and no Blizzard binaries, and no
builds are distributed. You need your own, legally owned Diablo II: Lord of Destruction (1.14);
Redivivus reads the MPQ archives from your installation.

At this commit (Ghidra database v2139):

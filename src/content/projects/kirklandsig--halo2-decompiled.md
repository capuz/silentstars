---
repo: "kirklandsig/halo2-decompiled"
name: "halo2-decompiled"
description: "Halo 2 decompilation (decomp) for the original Xbox: a matching decompilation of the retail game into C/C++ source, rebuilt byte for byte, toward native PC, Linux and handheld ports. Contributors welcome. Source only; bring your own disc."
readmeQualityOk: true
url: "https://github.com/kirklandsig/halo2-decompiled"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [66, 20]
topics: ["decompilation", "halo", "halo-2", "original-xbox", "reverse-engineering", "xbox", "bungie", "cpp", "decomp", "game-decompilation"]
stars: 201
forks: 31
openIssues: 8
closedIssues: 9
watchers: 9
contributors: 21
recentReleases: 1
createdAt: "2026-10-01T18:39:05Z"
lastCommitAt: "2026-12-23T10:41:51Z"
lastReleaseAt: "2026-12-15T21:17:10Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 26
maintainers: ["kirklandsig", "andrewnakas"]
openGraphImageUrl: "https://opengraph.githubassets.com/a1dc746648532944ff2edd53ba0b9dcd61ae0ebd55462054d7ec3f8ce1c1ac76/kirklandsig/halo2-decompiled"
---

# Halo 2 Decompilation (work in progress)

Halo 2 Decompilation is an independent preservation and reverse-engineering
project. It studies the retail executable of **Halo 2 for the original Xbox**
and recreates its program logic in human-readable C and C++ through
independent analysis. Each recreated function is checked against the retail
executable: built with the period-correct compiler, it must produce exactly
the same bytes. That check is what makes the recreated code verifiable. A
longer-term research goal is to study how the game's code could run on other
platforms, using game data that each user supplies from their own copy.

Alongside the game's own code, the project also decompiles **Havok**, the
physics library linked into the game, because Halo 2's vehicles, ragdolls and
projectiles have to behave exactly as they do on the Xbox. The executable's
other libraries (the Xbox SDK's, Bink video and so on) are not decompiled; a
port would replace them.

---
repo: "CrispyW0nton/Ghost-Studio"
name: "Ghost-Studio"
description: "Windows modding suite for KOTOR 1 & 2: inspect and edit models, build and rig custom characters, retarget animations, edit modules, author maps, and validate/export game-ready assets and modules."
readmeQualityOk: true
url: "https://github.com/CrispyW0nton/Ghost-Studio"
language: "Python"
languages: ["Python", "C++"]
languagePcts: [70, 29]
topics: ["animation-retargeting", "character-creator", "cpp", "fbx", "game-modding", "knights-of-the-old-republic", "kotor", "map-editor", "mdl", "mdx"]
stars: 12
forks: 3
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 4
recentReleases: 3
createdAt: "2026-03-04T23:40:54Z"
lastCommitAt: "2026-12-12T21:24:10Z"
lastReleaseAt: "2026-11-24T20:30:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 61
maintainers: ["CrispyW0nton"]
openGraphImageUrl: "https://opengraph.githubassets.com/c9c8ae564ee096b516d8cc23835a98d5797bd2fb11bb99c9f5eee3b984f2d4dd/CrispyW0nton/Ghost-Studio"
---

# Ghost-Studio

**A KOTOR 1 and KOTOR 2 modding suite for model inspection, animation
retargeting, character building, module editing, map authoring, and safe
export workflows.**

Ghost-Studio is a hybrid Visual Studio C++ host plus embedded Python Qt/PySide6
desktop application. It is built for *Star Wars: Knights of the Old Republic*
and *The Sith Lords* modding workflows, with a strong bias toward preserving
source game data, validating outputs, and keeping user-facing tools separated
from reusable core systems.

The active development branch is `main`.

> **Naming note:** the product is **GhostStudio** (formerly GhostRigger).
> Internal build identifiers still carry the original name for stability —
> the solution is `GhostRigger.sln`, native packages live under
> `native/GhostRigger.*`, environment variables use the `GHOSTRIGGER_` prefix,
> while both supported Windows build paths output `GhostStudio.exe`. The
> remaining GhostRigger identifiers are architectural identities; renaming
> them would break the build and orphan user settings, so they remain stable.

---
repo: "Raikaru/Orpheus"
name: "Orpheus"
description: "A native PC port of Persona 3 FES, built from the matching decompilation (Megami-Decomps/p3fes-decomp). Bring your own disc."
readmeQualityOk: true
url: "https://github.com/Raikaru/Orpheus"
language: "C"
languages: ["C", "Python"]
languagePcts: [69, 26]
stars: 16
forks: 0
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-12-09T17:56:52Z"
lastCommitAt: "2026-12-14T12:30:00Z"
lastReleaseAt: "2026-12-14T10:03:22Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 28
maintainers: ["Raikaru"]
openGraphImageUrl: "https://opengraph.githubassets.com/2db065f9284843001773c1a89b9051986256899be653876cc0cb725ac4aa50ad/Raikaru/Orpheus"
---

# Orpheus

Orpheus is an unofficial native port of **Shin Megami Tensei: Persona 3 FES** (PlayStation 2, USA, `SLUS-21621`). It runs the game's own code, recompiled
from the matching decompilation, [Megami-Decomps/p3fes-decomp](https://github.com/Megami-Decomps/p3fes-decomp), on a native platform layer: a loader, a
kernel and thread layer, a file layer for the disc's containers, pad input, sound (including CRI ADX), a movie player and an OpenGL renderer that stands
in for the PlayStation 2's graphics. It is not an emulator.

Orpheus builds on [Izanagi](https://github.com/Raikaru/Izanagi), the same kind of port for Persona 4. It began as a copy of that tree
([UPSTREAM.md](https://github.com/Raikaru/Orpheus/blob/HEAD/UPSTREAM.md) records what was taken from it and when), and most of the platform layer is still Izanagi's code, used under its MIT licence
([THIRD_PARTY.md](https://github.com/Raikaru/Orpheus/blob/HEAD/THIRD_PARTY.md)).

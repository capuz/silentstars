---
repo: "gminustwo/mgs-snakes"
name: "mgs-snakes"
description: "Metal Gear Solid: The Twin Snakes (GameCube) as a native PC port, by static recompilation. Bring your own discs."
readmeQualityOk: true
url: "https://github.com/gminustwo/mgs-snakes"
language: "C++"
languages: ["C++"]
languagePcts: [92]
stars: 306
forks: 10
openIssues: 17
closedIssues: 11
watchers: 8
contributors: 3
recentReleases: 2
createdAt: "2026-11-28T04:04:59Z"
lastCommitAt: "2026-12-02T09:30:32Z"
lastReleaseAt: "2026-12-01T06:22:59Z"
status: "newborn"
tags: ["solo_builder", "funded"]
healthScore: 87
undervaluedScore: 24
maintainers: ["rengar-91948", "ShizCalev"]
openGraphImageUrl: "https://opengraph.githubassets.com/d4dcc64c7101d8fc0ad73d4b9bb8885c88d8802ce52b3d8d143d1285f97525bc/gminustwo/mgs-snakes"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/rengar"]
---

# Twin Snakes Recomp

A static recompilation of **Metal Gear Solid: The Twin Snakes** (GameCube) for PC.

The game's own PowerPC code (`main.dol` and the game module `mgso.rel` it links at start) is
translated to C++ ahead of time and runs on a native runtime that stands in for the console's
hardware. **No game data is included**: you need your own disc images of the USA release
(`GGSEA4`, revision 0, discs 1 and 2; RVZ, ISO/GCM, WIA or GCZ), for the downloads as for your
own build.

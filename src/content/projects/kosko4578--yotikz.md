---
repo: "Kosko4578/yotikz"
name: "yotikz"
description: "Compatibility layer for Windows, made for average PCs (8 GB GPU, 16 GB RAM)"
readmeQualityOk: true
url: "https://github.com/Kosko4578/yotikz"
language: "HLSL"
languages: ["HLSL"]
languagePcts: [83]
stars: 50
forks: 4
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-12-04T13:23:04Z"
lastCommitAt: "2026-12-16T16:22:16Z"
lastReleaseAt: "2026-12-15T14:16:39Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 32
maintainers: ["Kosko4578", "codysk"]
openGraphImageUrl: "https://opengraph.githubassets.com/4a9294d35154850cf7ec9154fc67500349444533fca07890eff1866811fa7978/Kosko4578/yotikz"
discussionCount: 0
---

·
  ·

Yotikz, by **yotikz_0**, runs an Xbox Series title on a Windows PC, from a copy of the game
you own. It is tuned for average PCs (an 8 GB graphics card, 16 GB of RAM, a 6-core CPU) and
comes with its own launcher: unpack it, start it, press PLAY.

**This repository contains no game files, code or assets.** You need your own copy of the
game. Yotikz is not affiliated with or endorsed by the game's developer or publisher.

## What's new in v2.13

Many fixes for AMD cards:

- **Shaders written for each AMD generation.** The translator tells RDNA 2, 3 and 4 apart and,
  on AMD only, writes negated branches, ray queries' starting distance and their hits the way
  AMD's driver takes them (from VODKA-RDNA's findings, written anew). On NVIDIA the shaders are
  byte for byte the same as before.
- **A safer start on every card:** room kept for the game's 32-bit memory, file reads Windows
  refuses for a moment asked again, and after a graphics card reset the next start goes without
  frame generation, once.
- **Lighter on the processor:** a pipeline change costs less per draw.

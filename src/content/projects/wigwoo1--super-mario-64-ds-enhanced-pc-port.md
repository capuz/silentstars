---
repo: "wigwoo1/Super-Mario-64-DS-Enhanced-PC-Port"
name: "Super-Mario-64-DS-Enhanced-PC-Port"
description: "A full PC port of Super Mario 64 DS with DS Download play styled multiplayer in a browser, and enhanced features like a Radar system, higher frame rates, Resolution, and overall presentation"
readmeQualityOk: true
url: "https://github.com/wigwoo1/Super-Mario-64-DS-Enhanced-PC-Port"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [52, 30]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-18T09:58:04Z"
lastCommitAt: "2026-12-29T18:02:09Z"
lastReleaseAt: "2026-10-24T07:06:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 52
maintainers: ["wigwoo1", "codex"]
openGraphImageUrl: "https://opengraph.githubassets.com/43007dd261d9013cbf7089dc4a911fe96b1f9fe4fbf2827ab7c965abeb0a5099/wigwoo1/Super-Mario-64-DS-Enhanced-PC-Port"
---

# Super Mario 64 DS Enhanced PC Port

An **unfinished, experimental native Windows PC port**, based on
[tangosdev/sm64ds-decomp](https://github.com/tangosdev/sm64ds-decomp).
This repository contains the current development source. It is not a complete
game release, and planned features are not promises of current functionality.

The native game uses recovered game code and a Windows hardware layer. It
requires your own **unmodified European Rev 0 cartridge dump**. No ROM, extracted
game assets, personal saves, or proprietary compiler is included here.

After assembling a native kit with your ROM, use `PlayWithAudio.cmd` to enable
the experimental native audio, or `Play.cmd` for the existing launch behavior.
Audio listening accuracy and complete gameplay remain unverified.

## Current state

The December 29 checkpoint connects the existing Pair-a-Gone and On scene
to the native host resources and fixes the minigame score and Rules display
over the 3D scene. Muted isolated tests with prepared saves verify 74 matching
pairs, seven board refills, a natural Game Over at score 148, ranked scores
148/20/2, Play Again with a fresh board, and return to the Rec Room.

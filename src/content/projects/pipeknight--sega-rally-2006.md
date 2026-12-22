---
repo: "PipeKnight/sega-rally-2006"
name: "sega-rally-2006"
description: "Sega Rally 2006 PS2 recompilation launcher for your own disc"
readmeQualityOk: true
url: "https://github.com/PipeKnight/sega-rally-2006"
language: "Python"
languages: ["Python"]
languagePcts: [50]
stars: 8
forks: 0
openIssues: 3
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-14T09:38:50Z"
lastCommitAt: "2026-12-22T10:38:07Z"
lastReleaseAt: "2026-12-17T20:22:38Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 50
maintainers: ["PipeKnight"]
openGraphImageUrl: "https://opengraph.githubassets.com/2f661f4fdf7cffe84541653280bb285eca5e8d9aa9604c8c8b53f5d0a4dde5fe/PipeKnight/sega-rally-2006"
---

# Sega Rally 2006 Recomp

## Changes in v0.1.18

[Release files](https://github.com/PipeKnight/sega-rally-2006/releases/tag/v0.1.18)

Windows Low Spec now prefers the Direct3D 11 display driver for automatic SDL output on four or more available CPU threads. Vulkan still renders the game. In a short four-core Arcade test the slowest seconds improved from 29–31 to 36–37 FPS. Average speed changed little. Heavy traffic can still slow the game and stretch audio. Explicit driver and presentation choices remain available.

## Changes in v0.1.17

[Release files](https://github.com/PipeKnight/sega-rally-2006/releases/tag/v0.1.17)

Choose 6× Ultra or 8× Extreme for higher internal resolution. The new road and mip filtering options help tune texture detail at a distance. The renderer checks GPU limits, warms up shaders and can return to 1× if a high scale fails. Windows setup also checks and repairs cached launcher files. Setup warms up the moving Arcade grid. Windows Vulkan Low Spec can overlap graphics submission with game work. Automatic Windows presentation can retry with Direct3D 11 after a long legacy SDL display stall.

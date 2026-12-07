---
repo: "vcalderondev/lumen-psx"
name: "lumen-psx"
description: "Lumen PSX: a fast 3D frontend for the PlayStation Classic, with its own RetroArch 1.22 and Wayland/Weston stack"
readmeQualityOk: true
url: "https://github.com/vcalderondev/lumen-psx"
language: "C"
languages: ["C"]
languagePcts: [78]
stars: 5
forks: 0
openIssues: 5
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-14T01:48:03Z"
lastCommitAt: "2026-12-07T14:01:07Z"
lastReleaseAt: "2026-11-15T15:00:46Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 46
maintainers: ["vcalderondev"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1457283536/2d5c6b5f-d57a-4c73-a8b9-864dbfbbf3c6"
---

# Lumen

A lightweight game frontend for the PlayStation Classic.

**Website, screenshots and library manager: [lpsx.dev](https://lpsx.dev/)** ·
made by [Víctor Calderón](https://vcalderon.dev/)

- flat dashboard (OpenGL ES 3.0): full-screen game art, system tabs, the game's title with
  its facts as chips, a shelf of covers moved by springs; the focused cover, the selected
  system and the title block are lit in the colour of the selected game's cover
- systems: PlayStation, the console's built-in games, PlayStation Portable, Nintendo 64,
  NES, Super Nintendo, Mega Drive / Genesis, Game Boy / Color, Game Boy Advance, Arcade
  and homebrew apps, each declared by one file (docs/systems.md)
- system tabs with an animated switch (L2/R2), pages of games (L1/R1)
- "play" animation: a flat illustration of the system's machine, the game's disc or
  cartridge goes into it, and it fades out
- per-game background image (`games/<n>/background.jpg|png`) at ~30 % opacity,
  crossfaded and decoded on a worker thread so browsing never stutters
- launches games in RetroArch and comes back to the same game afterwards; a game starts
  without RetroArch's banners or debug lines, and RetroArch's…

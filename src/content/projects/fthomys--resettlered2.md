---
repo: "fthomys/ReSettlered2"
name: "ReSettlered2"
description: "ReSettlered II: static recompilation of The Settlers II Gold Edition (Die Siedler II Gold Edition) to native C with SDL3"
readmeQualityOk: true
url: "https://github.com/fthomys/ReSettlered2"
language: "C"
languages: ["C"]
languagePcts: [91]
topics: ["dos", "dos-game", "game-preservation", "linux", "recompiler", "reverse-engineering", "sdl3", "settlers", "settlers-2", "static-recompilation"]
stars: 59
forks: 3
openIssues: 1
closedIssues: 18
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-12-04T13:51:12Z"
lastCommitAt: "2026-12-16T16:15:52Z"
lastReleaseAt: "2026-12-07T23:18:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 41
maintainers: ["fthomys", "szabadkai", "pietrondo"]
openGraphImageUrl: "https://opengraph.githubassets.com/2855e72fd5bf14885e27bcf9cda0a2d9233ddff428fe7a2481894687354149ed/fthomys/ReSettlered2"
---

The game's own code is translated to C and runs without DOSBox or an emulator.</b>

> **Important**
>
> **No game files are included.** You need your own copy of *The Settlers
> II Gold Edition* 1.51 from GOG: the German, French, Polish or English
> (US) edition. Only the GOG editions are supported and tested. The packages
> hold only the launcher; it copies the game from your folder and
> translates `S2.EXE` on your machine.

## Features

### Screen
- The game fills the window at any size up to 6144×3840, 21:9 and 32:9
  included, also when you resize the window during a game.
- Menus and windows can have a different scale than the map.
- The mouse wheel zooms the map from 100% to 600% around the pointer.
- The game draws at the display's refresh rate, and the map scrolls by
  fractions of a pixel.
- Alt+Enter switches between a window and borderless fullscreen.

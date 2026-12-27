---
repo: "Kartones/syndicate-map-viewer"
name: "syndicate-map-viewer"
description: "Map viewer and tools for Bullfrog's Syndicate PC game"
readmeQualityOk: true
url: "https://github.com/Kartones/syndicate-map-viewer"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 9
forks: 0
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2022-07-24T17:23:08Z"
lastCommitAt: "2026-12-27T16:41:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 63
undervaluedScore: 45
maintainers: ["Kartones"]
openGraphImageUrl: "https://opengraph.githubassets.com/630feabe26aa2a572ac2c56d4b85ef958148c58ef1e5a061d7ed9e6fd02ece1e/Kartones/syndicate-map-viewer"
---

# Syndicate Map Viewer and Level Editor

## Purpose

Make a map viewer and a level editor for **Syndicate**, one of the best games ever made.

The repository holds three things:

- A level editor that runs in the browser. It shows a level, and it edits the tiles of a map and the entities, the scripts, the objectives and the computer players of a level. See [Level editor](#level-editor).
- Tools that export the tiles, the maps, the sprites and the animations of the game as image files. See [Usage](#usage).
- Documents about the file formats of the game. See [Documentation](#documentation).

## Assumptions

- This repository and the tools have been used from Linux and macOS systems, with the [Good Old Games version](https://www.gog.com/game/syndicate) of Syndicate, which comes with all files in uppercase. I run  the game via [DOSBOX](https://www.dosbox.com/), but there's no real need of that to use the tools.
- Readable over optimized code (YMMV, as in the end there are a lot of bit operations).

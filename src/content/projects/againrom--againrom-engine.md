---
repo: "againrom/againrom-engine"
name: "againrom-engine"
description: "Open source Rage of Mages engine implementation"
readmeQualityOk: true
url: "https://github.com/againrom/againrom-engine"
homepage: "https://againrom.com/"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["ai-assisted-development", "allods", "cross-platform", "ebitengine", "game-engine", "game-preservation", "game-reimplementation", "golang", "map-editor", "modding"]
stars: 29
forks: 2
openIssues: 1
closedIssues: 13
watchers: 0
contributors: 0
recentReleases: 10
createdAt: "2026-10-07T12:49:50Z"
lastCommitAt: "2026-12-09T00:00:00Z"
lastReleaseAt: "2026-10-09T15:02:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 50
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/594ef3a2a6f28c839825d0d7c83ecafce2d16c12f2c88f1a8c151eb850b0f16d/againrom/againrom-engine"
discussionCount: 0
---

# AgainROM

AgainROM is a new engine for **Rage of Mages** (Allods, 1998) and **Rage of
Mages II: Necromancer**. You play the original campaign with your own copy of
the game, on Windows, macOS or Linux.

It ships no game files. It reads the maps, graphics, sounds, music and movies
from the files of a copy that you already own. The English and the Russian
releases of both games work.

The campaign, towns, shops, the tavern, battles, spells, movies and saving all
run, but the game is a work in progress. Each known difference from the
original is listed in `docs/divergences/`.

## What you need

- 64-bit Windows, macOS on Intel or Apple Silicon, or Linux x86_64. See
  [Install on Linux](#install-on-linux) for its system libraries.
- The game files of Rage of Mages, English or Russian, from a Windows install
  or the CD, or of Rage of Mages II (see [Rage of Mages II](#rage-of-mages-ii)).
  Each game needs its own lawful copy. They are sold digitally, for example on
  GOG.

AgainROM only reads the game files. It never changes them.

## Game files of Rage of Mages

AgainROM reads these files from one game folder:

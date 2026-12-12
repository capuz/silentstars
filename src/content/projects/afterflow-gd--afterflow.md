---
repo: "afterflow-gd/afterflow"
name: "afterflow"
description: "input buffer cheat for Geometry Dash"
readmeQualityOk: true
url: "https://github.com/afterflow-gd/afterflow"
homepage: "https://afterflow-gd.github.io"
language: "C++"
languages: ["C++"]
languagePcts: [92]
topics: ["geometry-dash", "geometry-dash-cheats", "geometry-dash-hack", "geometrydash"]
stars: 40
forks: 45
openIssues: 2
closedIssues: 26
watchers: 6
contributors: 3
recentReleases: 10
createdAt: "2026-10-26T01:13:30Z"
lastCommitAt: "2026-12-12T18:51:09Z"
lastReleaseAt: "2026-11-03T15:51:16Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 97
undervaluedScore: 56
maintainers: ["prsevend"]
openGraphImageUrl: "https://opengraph.githubassets.com/5fb738ee3e08709841acc2bb9e08d705d30fa6a10aaea6a7e4a9a4eafe8db96c/afterflow-gd/afterflow"
---

A predictive input cheat that fixes your early clicks and makes them accurate.

---

Built for **Geometry Dash 2.2** (GD 2.2091, Geode 6.0.0) on Windows, macOS, Android and iOS. **F6** cycles stages anywhere. **F9** opens a custom in-game control panel with stage controls, a live log, copy log and a terminal shortcut. On mobile, a draggable **AF** button opens the same panel. Both desktop keys are Geode keybinds, so you can rebind them in mod settings or the keybinds popup.

## What It Does

Geometry Dash runs physics at a fixed **240 ticks per second**. Afterflow keeps a hidden ghost player and for every press or release it tests the input at its current tick and at delays of 1..n ticks. If pressing now would kill you but a delayed version survives, the input is held back and delivered on the surviving tick. The same check runs for releases so early clicks and early let-gos can both be corrected.

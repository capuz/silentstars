---
repo: "goatde/cornice"
name: "cornice"
description: "A home screen for Android tablets: launcher, study desk and dashboard, inspired by Caelestia shell"
readmeQualityOk: true
url: "https://github.com/goatde/cornice"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [93]
topics: ["android", "caelestia", "jetpack-compose", "kotlin", "launcher", "material-you", "tablet", "tiling"]
stars: 13
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-12-22T17:19:12Z"
lastCommitAt: "2026-12-28T14:26:40Z"
lastReleaseAt: "2026-12-27T22:05:51Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 48
maintainers: ["goatde", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b21b28c9b5e8eb79ee20d3dfa7fd16dd2b35a6e8e4111bb1a747ab7d4bb3a18/goatde/cornice"
---

# Cornice

A home screen for Android tablets that does three jobs: a launcher, a study desk, and a dashboard
for when you put the tablet down. It can also tile your apps side by side (experimental).

The look comes from [Caelestia shell](https://github.com/caelestia-dots/shell): a frame around your
wallpaper, panels that slide in from the edges, and colours taken from the image.

Written in Kotlin with Jetpack Compose. Tested on a Galaxy Tab A8 with Android 14 (One UI 6.1) and
on the Android 16 and 17 emulators.

## What it does

### Home screen

- **Colours from the wallpaper**: pick an image and the frame, the panels and the app icons follow
  its palette.
- **Widgets**: any app's widgets, on a grid, with move and resize.
- **Your setup in a file**: dock, widgets, settings and study minutes are saved on the tablet, ready
  to restore after a reinstall.

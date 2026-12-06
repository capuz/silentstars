---
repo: "drelymk/mod_viewer"
name: "mod_viewer"
description: "Preview 3DMigoto character mods in 3D"
readmeQualityOk: true
url: "https://github.com/drelymk/mod_viewer"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [72, 24]
stars: 55
forks: 9
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-08-02T05:25:15Z"
lastCommitAt: "2026-12-06T12:26:37Z"
lastReleaseAt: "2026-08-13T04:49:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 38
maintainers: ["drelymk"]
openGraphImageUrl: "https://opengraph.githubassets.com/52c6fc066f3f01f1da64068c686977e8d946d40de4a51dca6ea9e86466374a0b/drelymk/mod_viewer"
---

# 3DMigoto Mod Viewer

A desktop app for inspecting 3DMigoto character mods in 3D without launching the
game. Pick a mod folder and the viewer reads its INIs, buffers and textures,
rebuilds the model in a WebGPU viewport, and lets you preview toggles and
animations, inspect textures and weights, pose the model, and stage INI or mesh
edits that are written only when you click `Export`.

Supports Zenless Zone Zero (ZZMI), Genshin Impact (GIMI) and Wuthering Waves
(WWMI) mods, with conservative support for Honkai: Star Rail (SRMI).

## Quick start

- **Portable build:** run the executable on 64-bit Windows. It needs the
  Microsoft Edge WebView2 Runtime (built into Windows 11, delivered to Windows 10
  through Windows Update) and a WebGPU-capable GPU.
- **From source:** see [Running from source](#running-from-source).

Then click `Open Mod`, choose a mod folder, and drag in the viewport to look
around. The UI is available in English, Simplified Chinese, Japanese, Korean,
Spanish and Russian (`Settings` > `Language`); the steps below use the English
labels.

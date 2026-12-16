---
repo: "PresidentRaptor/Ace-Combat-04-PC-Port"
name: "Ace-Combat-04-PC-Port"
description: "Native Windows PC port of Ace Combat 04: Shattered Skies (USA, SLUS-20152). Beta; bring your own ISO. Built through static recompilation."
readmeQualityOk: true
url: "https://github.com/PresidentRaptor/Ace-Combat-04-PC-Port"
language: "C"
languages: ["C"]
languagePcts: [76]
topics: ["game-port", "static-recompilation", "vulkan", "windows", "ace-combat-04"]
stars: 16
forks: 1
openIssues: 6
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 5
createdAt: "2026-10-13T18:21:43Z"
lastCommitAt: "2026-12-16T01:03:15Z"
lastReleaseAt: "2026-12-16T01:08:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 43
maintainers: ["PresidentRaptor", "dependabot[bot]", "sal063"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d835745fbce38ac2c5a67ab4df6e02779337c87628c12885859eac185a41a75/PresidentRaptor/Ace-Combat-04-PC-Port"
---

# Ace Combat 04: Shattered Skies - PC Port

A work-in-progress native Windows port of **Ace Combat 04: Shattered Skies**
(PlayStation 2, USA, SLUS-20152), built through static recompilation.

The priority is faithful gameplay with the original assets: correct rendering,
audio, controls, saving and widescreen presentation. Higher rendering resolutions,
edge smoothing and replacement textures are available; HD texture packs are optional.
This is not a complete remaster or a fully validated campaign release.

The original executable's main CPU functions are translated to C ahead of time
and compiled into `ac4.exe`. A shared runtime implements the console services,
Vulkan GS graphics, vector units, audio, movie decoding, memory cards and input.
The port runs independently of an Ace Combat 5 installation.

The recompiler and shared runtime originate in
[sal063's Ace Combat 5 static recompilation](https://github.com/sal063/Ace-Combat-5-Static-recompilation).
This project adds the AC4 configuration, native AC4 sound services, and the
rendering, widescreen and Windows fixes described below. Original attribution
and licenses are retained.

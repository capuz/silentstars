---
repo: "AetherKiri/Aether"
name: "Aether"
description: "A cross-platform, multi-runtime visual novel emulator using Godot 4 as the rendering layer."
readmeQualityOk: true
url: "https://github.com/AetherKiri/Aether"
homepage: "https://AetherKiri.github.io"
language: "GDScript"
languages: ["GDScript", "C++"]
languagePcts: [41, 29]
topics: ["ios", "kirikiri", "macos", "galgame", "alicesoft", "android", "artemis", "bgi", "catsystem2", "emulator"]
stars: 301
forks: 24
openIssues: 18
closedIssues: 122
watchers: 3
contributors: 14
recentReleases: 0
createdAt: "2026-04-04T13:35:30Z"
lastCommitAt: "2026-12-29T22:51:14Z"
lastReleaseAt: "2026-08-16T20:46:33Z"
status: "thriving"
tags: []
healthScore: 97
undervaluedScore: 33
maintainers: ["yorkyang2333", "akitaSummer", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4c4ae7c3ee868fd160bf935229020b03395d98a879239ceeec4f7bb638632185/AetherKiri/Aether"
discussionCount: 1
---

A Godot-hosted, extensible multi-runtime platform for visual novels.<br>

## Overview

Aether runs multiple visual-novel engines inside one Godot 4.7 app. A
single `AetherRuntimePlayer` hosts the native runtimes behind a versioned
provider ABI, while Godot owns the product surface: UI, final-frame
presentation, input, settings, export presets, and platform packaging. The
runtime dispatcher selects the engine from each game's markers and
capabilities.…

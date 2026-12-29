---
repo: "varifocal/Vdex"
name: "Vdex"
description: "A simple desktop environment for users who miss samsung dex provding much more too"
readmeQualityOk: true
url: "https://github.com/varifocal/Vdex"
homepage: "https://github.com/varifocal/Vdex"
language: "Kotlin"
languages: ["Kotlin", "Dart"]
languagePcts: [47, 36]
topics: ["android", "plasma", "samsung-dex", "shizuku", "virtual-display"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-12-19T06:49:13Z"
lastCommitAt: "2026-12-29T15:42:47Z"
lastReleaseAt: "2026-12-22T19:23:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 54
maintainers: ["varifocal", "NarYuki"]
openGraphImageUrl: "https://opengraph.githubassets.com/73967bb9f092cefe0a29011da3406cb4b3ab176883cc4555143c792e48689474/varifocal/Vdex"
---

# Vdex

Desktop mode for Android tablets and phones, powered by Shizuku and written in native Jetpack Compose, Kotlin, and C++20.

Vdex runs a windowed desktop shell (**Vbook**) on a direct `VirtualDisplay`, offers an experimental **Native Freeform** hybrid mode, or hands off to **Samsung DeX** on One UI devices.

## Screenshots

## What it does

### Vbook desktop
- Runs Android apps in resizable floating windows on a direct `VirtualDisplay` with DWM-style lifecycle, snapping, square tiled corners, taskbar hover previews, global `Alt+Tab` restore for minimized windows, `Win+D` desktop toggle, and drag marquee selection.
- Pulls Display 0 system dialogs and permission prompts into Vdex so you do not have to switch back to the phone screen.
- Includes built-in Shizuku `screenrecord` capture (hooked into the Samsung OEM screen recorder tile and quick peek REC button), screenshot chords, and area snip.
- Supports external monitor mirror, extend, and external-only output alongside Laptop mode.

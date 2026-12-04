---
repo: "ChildeRolando/ArkDPS"
name: "ArkDPS"
description: "Arknights per-operator damage and DPS checker. Validated local prototype; product design in progress."
originalDescription: "Arknights per-operator damage and DPS checker. Validated local prototype; product design in progress."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ChildeRolando/ArkDPS"
language: "Python"
languages: ["Python"]
languagePcts: [62]
stars: 10
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-06T22:18:31Z"
lastCommitAt: "2026-12-04T19:48:42Z"
lastReleaseAt: "2026-11-21T05:49:30Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 59
maintainers: ["ChildeRolando"]
openGraphImageUrl: "https://opengraph.githubassets.com/1aa8e9c01110ea79fccad460fbf31ed66953d70f4b7c4f17a14c4d6522022579/ChildeRolando/ArkDPS"
---

# ArkDPS

ArkDPS is a Windows battle statistics tool for *Arknights*. During battles you can view team-wide DPS, the operator ranking, and enemy HP, and you can also pin the ranking to a topmost HUD. After a battle, you can review or export data under "History Records".

## Download and Launch

1. Go to [GitHub Releases](https://github.com/ChildeRolando/ArkDPS/releases) and download the Windows x64 portable package `ArkDPS-<版本>-win-x64.zip`.
2. Extract the ZIP to a writable directory and launch `ArkDPS.Desktop.exe`. The program always requires administrator privileges. Confirm the Windows prompt when it appears; you do not need to right-click to launch it each time. The portable package includes its own runtime, so you do not need to install Python or .NET separately.
3. Select a platform in "Connection Settings". **MuMu 12** requires Root to be enabled and an adapted build of the Android client to be running. Currently supported are the official Android **2.7.91** and **2.8.01** versions. ArkDPS detects instances through the ADB bundled with the emulator. If multiple instances are detected, manually select the one running the game.

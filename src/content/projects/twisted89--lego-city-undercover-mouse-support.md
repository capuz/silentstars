---
repo: "twisted89/Lego-City-Undercover-Mouse-Support"
name: "Lego-City-Undercover-Mouse-Support"
description: "Mouse support for Lego City Undercover"
readmeQualityOk: true
url: "https://github.com/twisted89/Lego-City-Undercover-Mouse-Support"
language: "C++"
languages: ["C++", "PowerShell"]
languagePcts: [78, 22]
stars: 6
forks: 1
openIssues: 1
closedIssues: 4
watchers: 2
contributors: 2
recentReleases: 1
createdAt: "2024-09-16T15:45:07Z"
lastCommitAt: "2026-12-07T12:32:40Z"
lastReleaseAt: "2026-12-06T16:13:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 69
maintainers: ["caffeineLover", "twisted89"]
openGraphImageUrl: "https://opengraph.githubassets.com/94846fd1f4b4f6e2617de897490c89fcb9805bd9df2dbc884a366165ac38241e/twisted89/Lego-City-Undercover-Mouse-Support"
---

# Lego City Undercover Plus

## Features

- Control the camera using your mouse
- Right, Left, Middle, and Side mouse buttons all function
- Mouse sensitivity can be adjusted.
- Toggle mouse support on/off
- Toggle fullscreen / windowed mode.
- Remember the state of Red Brick extras (no more setting them every game!)

## Installation

- Close the game. Only Windows x64 executable **1.0.0.15609011** is supported.
- Download and extract the complete release ZIP to a separate folder.
- Run the package's `Install.ps1` with your game directory and `-Edition Steam`
  or `-Edition GOG`. The installer saves and verifies a copy of your game's
  original `steam_api64.dll` in the `proxy` folder, then installs the mod's DLL
  in the game folder.
- Follow the [installation, upgrade, rollback, and troubleshooting guide](https://github.com/twisted89/Lego-City-Undercover-Mouse-Support/blob/HEAD/docs/INSTALL.md).
  Do not simply overwrite the original DLL. If v1.0.0 already replaced it, recover it from a backup or your storefront's Verify/Repair first.

## Build and package

With Visual Studio 2026 C++ tools (v145) and the Windows SDK installed:

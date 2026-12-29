---
repo: "ShadowKingPSV/warband-vita"
name: "warband-vita"
description: "Unofficial native PS Vita port of Mount & Blade: Warband, based on the original Android version (1.071). Calradia is calling..."
readmeQualityOk: true
url: "https://github.com/ShadowKingPSV/warband-vita"
homepage: "https://www.konsolx.com"
language: "C"
languages: ["C"]
languagePcts: [85]
topics: ["android-port", "game-port", "homebrew", "mount-and-blade", "native-port", "ps-vita", "psvita", "vitagl", "vitasdk", "warband"]
stars: 15
forks: 1
openIssues: 1
closedIssues: 1
watchers: 2
contributors: 3
recentReleases: 6
createdAt: "2026-12-11T13:13:21Z"
lastCommitAt: "2026-12-29T16:59:47Z"
lastReleaseAt: "2026-12-29T17:09:53Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 74
undervaluedScore: 50
maintainers: ["ShadowKingPSV"]
openGraphImageUrl: "https://opengraph.githubassets.com/dae5f4cf6077c9ce303c80198c00078bce6cb5652971da968141ae86fc3e0702/ShadowKingPSV/warband-vita"
---

# Mount & Blade: Warband Vita

*Calradia is calling...*

*Click the image to watch the release trailer on YouTube.*

[English](#english) | [Türkçe](#türkçe)

---

## English

Contents: [What you need](#what-you-need) | [Installation](#installation) | [Controls](#controls) |
[FAQ](#faq) | [Known issues](#known-issues) | [Reporting issues](#reporting-issues) |
[Building](https://github.com/ShadowKingPSV/warband-vita/blob/HEAD/BUILDING.md) | [Changelog](https://github.com/ShadowKingPSV/warband-vita/blob/HEAD/CHANGELOG.md)

An unofficial native port of **Mount & Blade: Warband** for the PlayStation Vita, based on the
original Android / NVIDIA SHIELD version (1.071, package `com.taleworlds.mbwarband`).

The port runs the original ARMv7 game engine (`libMBExpMobile.so`) natively on the PS Vita through
a shared library loader (so-loader), with platform-specific adaptations and optimisations for the
Vita's hardware. Android system calls are replaced with Vita ones and the game draws through
vitaGL. It does not emulate an Android device and is not a streaming solution.

An AI-assisted port by **ShadowKing**. Non-commercial: free, no donations.

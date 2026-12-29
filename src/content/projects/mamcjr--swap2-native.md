---
repo: "mamcjr/Swap2-Native"
name: "Swap2-Native"
description: "Switch 2 games running natively on Android phones (fork of Banana Native)"
readmeQualityOk: true
url: "https://github.com/mamcjr/Swap2-Native"
language: "C"
languages: ["C", "Python"]
languagePcts: [48, 24]
stars: 134
forks: 12
openIssues: 16
closedIssues: 2
watchers: 7
contributors: 3
recentReleases: 10
createdAt: "2026-11-08T17:00:12Z"
lastCommitAt: "2026-12-29T17:07:03Z"
lastReleaseAt: "2026-11-14T13:27:28Z"
status: "newborn"
tags: ["funded", "release_machine"]
healthScore: 81
undervaluedScore: 27
maintainers: ["seedds", "mamcjr"]
openGraphImageUrl: "https://opengraph.githubassets.com/b332522902de2a4c45623d60127be2b15f48473dea7df943442232d71156c9bf/mamcjr/Swap2-Native"
fundingLinks: ["GITHUB:https://github.com/mamcjr", "KO_FI:https://ko-fi.com/mamcjr", "BUY_ME_A_COFFEE:https://buymeacoffee.com/mamcjr"]
discussionCount: 6
---

# Swap2-Native

Play your own copies of Nintendo Switch 2 games natively on Android phones.

It is not an emulator: the game's own ARM64 code runs directly on the phone's CPU (rewritten only where Android's kernel requires it), a host answers the Switch 2's system calls and services, the game's NVN2 graphics commands are replayed on Vulkan, and its shaders are translated to SPIR-V, offline on a computer or on the phone itself. The app is `com.swap2native`; one APK runs every game.

Forked from Banana Native v0.1.1 by moceure, itself built on nxnative by seedds (MIT).

> **Caution**
>
> Only download the app from this repository's [Releases](https://github.com/mamcjr/Swap2-Native/releases). Copies elsewhere are not made here.

> **Important**
>
> Experimental. Most of this code was written with AI coding assistants and tested by hand on a few phones, mostly one POCO F7 Ultra. Expect bugs, heat and slowdowns.

## Games

Version 0.2.8-beta carries 217 game profiles, 91 of them for Switch 2 games. Opened on our phones so far: the 12 in this first table. The other 79 are [listed below](#profiles-not-tested-here-yet), 68 of them new in 0.2.8.

---
repo: "PythonnXD/Real-Racing-3-PC-Port"
name: "Real-Racing-3-PC-Port"
description: "A PC port of Real Racing 3, running natively on Windows without Android Emulator"
readmeQualityOk: true
url: "https://github.com/PythonnXD/Real-Racing-3-PC-Port"
language: "C"
languages: ["C", "C++"]
languagePcts: [52, 48]
stars: 74
forks: 2
openIssues: 6
closedIssues: 3
watchers: 3
contributors: 1
recentReleases: 6
createdAt: "2026-11-27T12:11:45Z"
lastCommitAt: "2026-12-05T12:30:35Z"
lastReleaseAt: "2026-12-04T03:56:24Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 76
undervaluedScore: 27
maintainers: ["PythonnXD"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1474391166/639e0060-ea65-4b6c-b235-1fac5b49beed"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/paithon_xd"]
---

# Real Racing 3 PC Port (And Merry Christmas to you! 🎄❄️🎁)

A native Windows x64 port of Real Racing 3 (Android). It runs offline through Direct3D 11 (via ANGLE) and WASAPI audio, with keyboard, gamepad, and a built-in launcher packed into one executable.

> **Warning**
>
> This repo and its releases do not include any EA or Firemonkeys game files. You need to provide your own Real Racing 3 APK and `com.ea.games.r3_row` data folder.

## Support this project by giving the repo a star!

Support the project by giving the repo a star to get recognition, also share this project to everyone who's interested in Real Racing 3!

## What's in it

Opening `rr3_pc.exe` brings up the launcher. Hit **Play** and the game starts right in the same process (or run `rr3_pc.exe --play` to skip the launcher).

Under the hood, Dynarmic translates the game's ARM64 binary into native x86-64 code on the fly, backed by a custom ELF64 loader, Bionic/JNI shims, ANGLE (OpenGL ES over Direct3D 11), DirectWrite text rendering, and WASAPI audio.

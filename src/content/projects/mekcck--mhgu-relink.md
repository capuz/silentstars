---
repo: "MEKCCK/MHGU-Relink"
name: "MHGU-Relink"
description: "MHGU Relink: Monster Hunter Generations Ultimate recompiled for PC and Android, with Rust networking and emulator crossplay"
originalDescription: "MHGU Relink: Monster Hunter Generations Ultimate recompiled for PC and Android, with Rust networking and emulator crossplay"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/MEKCCK/MHGU-Relink"
language: "C"
languages: ["C", "C++"]
languagePcts: [50, 29]
topics: ["android", "crossplay", "mhgu", "monster-hunter", "recompilation", "rust", "vulkan"]
stars: 17
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 20
recentReleases: 10
createdAt: "2026-11-06T19:17:33Z"
lastCommitAt: "2026-11-28T12:04:52Z"
lastReleaseAt: "2026-11-26T16:09:37Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 48
maintainers: ["MEKCCK", "a3905579045-alt", "morerokk"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d5e77edb95e37a3988b9f1035b9127a1c64667dfddcd57f87923cbc1dd5a322/MEKCCK/MHGU-Relink"
---

# MHGU Relink

**Native PC / Android recompilation of Monster Hunter Generations Ultimate (Switch 1.4.0), with Rust networking and Ryujinx / suyu emulator crossplay.**

This project statically translates the game's original 32-bit ARM code into C, which then runs on Vulkan through the same host runtime. The runtime reimplements Switch system services, the NVN graphics API, and the audio and media libraries. Both PC and Android support native HDR output. The networking layer is rewritten in Rust and supports LAN, an internet hub, and interoperability with Ryujinx / suyu emulators.

**This repository contains no game code, ROMs, keys, save data, or APKs.** Game code is generated locally by each player from their own `exefs` / `romfs`.

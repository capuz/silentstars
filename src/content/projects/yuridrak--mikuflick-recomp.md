---
repo: "YuriDrak/mikuflick-recomp"
name: "mikuflick-recomp"
description: "Hatsune miku's game, Miku Flick/02 ported from Ios 5.0 to linux"
readmeQualityOk: true
url: "https://github.com/YuriDrak/mikuflick-recomp"
language: "C"
languages: ["C"]
languagePcts: [81]
stars: 26
forks: 2
openIssues: 1
closedIssues: 3
watchers: 1
contributors: 4
recentReleases: 5
createdAt: "2026-11-24T15:04:23Z"
lastCommitAt: "2026-12-08T17:58:53Z"
lastReleaseAt: "2026-11-28T13:50:31Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 46
maintainers: ["Tehcnological", "buffolollo", "YuriDrak"]
openGraphImageUrl: "https://opengraph.githubassets.com/bdce2dd2b93e753d53740df232b91f5d1a3c6a2c7f66ba609ab6193fdaee9478/YuriDrak/mikuflick-recomp"
---

# Miku Flick/02 — native Linux, Android and iOS port

A clean-room C11/SDL2 reimplementation of *Miku Flick/02* (SEGA, iOS v1.1.5) for Linux, Android (see [`android/README.md`](https://github.com/YuriDrak/mikuflick-recomp/blob/HEAD/android/README.md)) and iOS (see [`ios/README.md`](https://github.com/YuriDrak/mikuflick-recomp/blob/HEAD/ios/README.md)). The rhythm-game rules — note timing, judgement windows, scoring, combo bonus, tension gauge and ranks — are reproduced from the reverse-engineered original, as documented in [`docs/`](https://github.com/YuriDrak/mikuflick-recomp/blob/HEAD/docs/).

> **This repository ships no game data.** It contains no SEGA/Crypton assets, music, video, artwork or charts. You need your own legally obtained, decrypted copy of `com.sega.MikuFlick02-iOS5.0-(Clutch-2.0.4).ipa` [ios3-6-ipas](https://archive.org/download/ios3-6-ipas) (v1.1.5, armv7). The port extracts the IPA locally and reads its tables, movies, audio and textures at runtime.

## Download

Ready-made builds are on the [latest release](https://github.com/YuriDrak/mikuflick-recomp/releases/latest). On first start, each app asks for your IPA and imports it.

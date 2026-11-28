---
repo: "YuriDrak/mikuflick-recomp"
name: "mikuflick-recomp"
description: "Hatsune miku's game, Miku Flick/02 ported from Ios 5.0 to linux"
readmeQualityOk: true
url: "https://github.com/YuriDrak/mikuflick-recomp"
language: "C"
languages: ["C"]
languagePcts: [89]
stars: 19
forks: 2
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 4
recentReleases: 4
createdAt: "2026-11-24T15:04:23Z"
lastCommitAt: "2026-11-28T12:11:06Z"
lastReleaseAt: "2026-11-27T23:27:50Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 100
undervaluedScore: 52
maintainers: ["Tehcnological", "buffolollo", "YuriDrak"]
openGraphImageUrl: "https://opengraph.githubassets.com/a6e5124caf5ab3d068b45ba0598a9043d242b33e767de6533f3df809cc360077/YuriDrak/mikuflick-recomp"
---

# Miku Flick/02 — native Linux, Android and iOS port

A clean-room C11/SDL2 reimplementation of *Miku Flick/02* (SEGA, iOS v1.1.5) for Linux, Android (see [`android/README.md`](https://github.com/YuriDrak/mikuflick-recomp/blob/HEAD/android/README.md)) and iOS (see [`ios/README.md`](https://github.com/YuriDrak/mikuflick-recomp/blob/HEAD/ios/README.md)). The rhythm-game rules — note timing, judgement windows, scoring, combo bonus, tension gauge and ranks — are reproduced from the reverse-engineered original, as documented in [`docs/`](https://github.com/YuriDrak/mikuflick-recomp/blob/HEAD/docs/).

> **This repository ships no game data.** It contains no SEGA/Crypton assets, music, video, artwork or charts. You need your own legally obtained, decrypted copy of `com.sega.MikuFlick02-iOS5.0-(Clutch-2.0.4).ipa` [ios3-6-ipas](https://archive.org/download/ios3-6-ipas) (v1.1.5, armv7). The port extracts the IPA locally and reads its tables, movies, audio and textures at runtime.

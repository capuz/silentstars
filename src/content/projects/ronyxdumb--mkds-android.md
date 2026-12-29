---
repo: "RonyxDumb/mkds-android"
name: "mkds-android"
description: "Native Mario Kart DS port for Android."
readmeQualityOk: true
url: "https://github.com/RonyxDumb/mkds-android"
language: "C"
languages: ["C"]
languagePcts: [95]
stars: 84
forks: 7
openIssues: 12
closedIssues: 101
watchers: 11
contributors: 2
recentReleases: 6
createdAt: "2026-11-16T19:51:26Z"
lastCommitAt: "2026-12-29T12:00:17Z"
lastReleaseAt: "2026-12-10T22:28:53Z"
status: "thriving"
tags: ["solo_builder", "release_machine", "under_pressure"]
healthScore: 90
undervaluedScore: 37
maintainers: ["claude", "RonyxDumb"]
openGraphImageUrl: "https://opengraph.githubassets.com/de1ba39c6c573ba211853e34ec3913e1598816ae46ef56455f57fa1f8ea9181f/RonyxDumb/mkds-android"
---

# Mario Kart DS for Android

A native Android port of *Mario Kart DS*, built from the [mkds](https://github.com/RonyxDumb/mkds) decompilation.

This is **not an emulator**: the game's C code is compiled for ARM and runs directly on your phone, with the Nintendo
DS hardware replaced by a native platform layer (OpenGL ES 3 graphics, native sound driver, Android input and audio).

**No game content is included.** You need your own dump of the game.

## Features
- Native performance on 32-bit and 64-bit ARM phones
- High-resolution 3D rendering
- One widescreen screen: the two DS screens are made into one picture that fills the display (see below)
- 120 fps (and higher) on high refresh rate displays, through frame interpolation
- Touch controls designed for phones, with a floating stick
- Gamepad support (USB and Bluetooth); on-screen controls hide automatically
- Local multiplayer over Wi-Fi between phones running the app (Multi-Card Play)
- Online multiplayer: the same Multi-Card Play over the internet, through a small relay server you can host yourself
- Game language follows the phone's language (English, French, German, Italian, Spanish)
- Two extra cups with the eight courses…

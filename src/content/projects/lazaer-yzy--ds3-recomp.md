---
repo: "Lazaer-YZY/ds3-recomp"
name: "ds3-recomp"
description: "Dark Souls III (PS4) statically recompiled to native Android arm64. Tested on Snapdragon/Adreno only. Dual-screen HUD for the AYN Thor. Bring your own game."
readmeQualityOk: true
url: "https://github.com/Lazaer-YZY/ds3-recomp"
language: "Shell"
languages: ["Shell"]
languagePcts: [98]
topics: ["adreno", "android", "ayn-thor", "dark-souls-3", "ps4", "recompilation", "turnip", "vulkan"]
stars: 56
forks: 6
openIssues: 26
closedIssues: 7
watchers: 2
contributors: 2
recentReleases: 9
createdAt: "2026-12-07T23:23:56Z"
lastCommitAt: "2026-12-29T17:53:42Z"
lastReleaseAt: "2026-12-29T17:58:27Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 62
undervaluedScore: 20
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/2012f55303455abf1b13e277e161ce33f05403d639cbb0dc636d0838600cbba2/Lazaer-YZY/ds3-recomp"
---

# DS3 Recomp: Dark Souls III (PS4) running natively on Android

An unofficial, fan-made port of the PS4 version of Dark Souls III to Android handhelds and phones. The game's x86-64 code is **statically recompiled** to native arm64 code, the PS4 system libraries are implemented on the host, and the game's GNM/GCN graphics are translated to Vulkan, running on the open-source Turnip driver on Snapdragon (Adreno) GPUs.

It is not an emulator running the game in a loop of interpretation: the game's code is compiled ahead of time, once, on the phone itself.

> **Built on the Bloodborne Android port.** This project exists because of [ducvd89](https://github.com/ducvd89)'s [Bloodborne-Android](https://github.com/ducvd89/Bloodborne-Android) (the Android app, runtime and renderer) and [Bloodborne Android Rebuild Tool](https://github.com/ducvd89/Bloodborne-android-rebuild-tool) (the static recompiler), which in turn build on [shadPS4](https://github.com/shadps4-emu/shadPS4). DS3 Recomp is a modified version of them, adapted to Dark Souls III. It is not the original, nor an official release of it. Full credits in [NOTICE.md](https://github.com/Lazaer-YZY/ds3-recomp/blob/HEAD/NOTICE.md).

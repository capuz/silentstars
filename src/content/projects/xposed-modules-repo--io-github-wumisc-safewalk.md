---
repo: "Xposed-Modules-Repo/io.github.wumisc.safewalk"
name: "io.github.wumisc.safewalk"
description: "Safe Travel SafeWalk · Walking Safety LSPosed Module (rear-camera road view + head-down walking reminder)"
originalDescription: "安全出行 SafeWalk · 行走安全 LSPosed 模块（后置摄像头路况 + 低头看路提醒）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Xposed-Modules-Repo/io.github.wumisc.safewalk"
homepage: "https://github.com/Xposed-Modules-Repo/io.github.wumisc.safewalk"
language: "Java"
languages: ["Java", "Kotlin"]
languagePcts: [57, 42]
stars: 13
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-26T07:53:12Z"
lastCommitAt: "2026-11-29T12:27:29Z"
lastReleaseAt: "2026-11-26T18:40:04Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 52
maintainers: ["wumisc"]
openGraphImageUrl: "https://opengraph.githubassets.com/bb8ec56522a01711cc4f9bc70d03f2da2c50563e08edef61aa1338291240d9c2/Xposed-Modules-Repo/io.github.wumisc.safewalk"
---

# Safe Travel SafeWalk

> The sea is wide and the sky is open; go bravely and walk.

A **travel-awareness** tool that runs mainly on the local device. It uses the phone's built-in accelerometer to tell whether you are actually walking, and only reminds you when you are. It does not depend on GMS, and tracks, location, and emergency information never leave the device.

| Item | Description |
|---|---|
| System | Android 13+ (minSdk 33 / compileSdk 37) |
| Form | Regular app; can optionally be used as an LSPosed module, with scope **only** needing "System UI (SystemUI)" |
| License | AGPL-3.0 |
| Current version | 5.7.20-lx102 (versionCode 142) |

## Two Run Modes (the most important section of this text)

The bottom line first: **it works without any framework installed; installing one only adds a layer of capabilities inside System UI.** Many people assume this is a "must-root module," but none of the core features are in SystemUI at all.

### Standalone mode (no root, no framework)

Just install the APK and grant permissions, and everything runs inside the app's own process:

---
repo: "qawse110/dsh-launcher-android"
name: "dsh-launcher-android"
description: "DshLauncher: single-APK Android launcher for DeepSeek Harness with embedded Node runtime"
originalDescription: "DshLauncher: single-APK Android launcher for DeepSeek Harness with embedded Node runtime"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/qawse110/dsh-launcher-android"
language: "Kotlin"
languages: ["Kotlin", "Java"]
languagePcts: [57, 32]
stars: 24
forks: 2
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-08-15T06:13:07Z"
lastCommitAt: "2026-12-21T11:01:48Z"
lastReleaseAt: "2026-08-16T23:02:40Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 71
undervaluedScore: 9
maintainers: ["qawse110"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c46f62ceaebfcf82382e84b9223d65697bdf93602dd48eb90ca733463a6a4f8/qawse110/dsh-launcher-android"
---

# DshLauncher (Android)

A single-APK Android launcher for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (dsh). It bundles a Node.js aarch64 runtime and a Termux toolchain, installs and updates dsh through the official npm package `@deepseek-ai/dsh`, and launches `dsh web` (`http://127.0.0.1:3080`) directly on the device, with a built-in WebView interface.

**Termux and an external Node are not required.** Network access is used only for the first npm install and for later updates.

- Package name `com.dsh.launcher` · current version **v4.22.0** (versionCode 317)
- Compatibility baseline: **DSH 0.3.0-rc.4** · bundled Node **24.24.0** (`^24.22.3 || >=26.13.1`). Version information is centralized in `app/src/main/assets/dsh-runtime.json`, which both Kotlin and the install script read.
- Architecture: AGP 9.0 / Kotlin / Gradle 8.x · minSdk 24 / targetSdk 28 / compileSdk 35

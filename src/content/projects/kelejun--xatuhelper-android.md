---
repo: "Kelejun/XATUHelper-Android"
name: "XATUHelper-Android"
description: "Xi'an University of Technology campus assistant · Native Android / Kotlin + Jetpack Compose"
originalDescription: "西安工业大学校园助手 · 原生 Android / Kotlin + Jetpack Compose"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Kelejun/XATUHelper-Android"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [95]
stars: 21
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-01T04:43:13Z"
lastCommitAt: "2026-12-14T09:08:21Z"
lastReleaseAt: "2026-11-11T04:32:48Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 52
maintainers: ["Kelejun", "Amboo-git", "linpigeon"]
openGraphImageUrl: "https://opengraph.githubassets.com/16904e6f9f7926064838c3c582ade1f289ba28a3663dacee04eb63082f71ead5/Kelejun/XATUHelper-Android"
---

# XATune for Android

Xiangong Assistant Android edition. It automatically fetches class schedules, exam arrangements, credits and other information from the academic affairs website. It also offers small features such as querying dormitory electricity fees, check-in, and leave requests/cancellations.

> To view the iOS version repository, go to [XATUHelper](https://github.com/Kelejun/XATUHelper)

## Download

       alt="Download on GitHub" height="40">
       alt="Download on the App Store" height="40">

## Build

Requires JDK 17 and Android SDK 36.

```sh
./gradlew :app:assembleDebug
./gradlew :app:testDebugUnitTest :app:lintDebug
./gradlew :app:assembleRelease
```

APKs are built separately for `arm64-v8a`, `armeabi-v7a`, `x86`, and `x86_64`. After the build completes, run `python3 scripts/package-release.py`. The output goes to `dist/<version>/per-abi/`.
Except for QA/Benchmark builds, neither Debug nor Release builds include a sample account entry point.

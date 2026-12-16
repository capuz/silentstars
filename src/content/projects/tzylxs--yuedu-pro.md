---
repo: "TZYLXS/yuedu-pro"
name: "yuedu-pro"
description: "Reader Pro: an Android 7.0+ reader built from Legado source code (dual armv7 / arm64 builds) that connects directly to the FnReader library on Feiniu fnOS"
originalDescription: "阅读Pro：Legado 源码编译的 Android 7.0+ 版阅读器（armv7 / arm64 双产物），可直连飞牛 fnOS 上的 FnReader 书库"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/TZYLXS/yuedu-pro"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [78]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-11-07T19:54:57Z"
lastCommitAt: "2026-12-16T16:02:49Z"
lastReleaseAt: "2026-12-16T16:23:57Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 44
maintainers: ["TZYLXS"]
openGraphImageUrl: "https://opengraph.githubassets.com/b779a513a7ef6ec7ae75ea60b65bcf3693fda604bf21b8dd1905f08e3fef5d25/TZYLXS/yuedu-pro"
---

# 阅读Pro

> Discussion groups: 778213624 / 339426057 / 1063542188

An **Android 7.0+ (API 24+)** build compiled from the [Legado（阅读）](https://github.com/LegadoTeam/legado) source code,
provided as two artifacts, **armv7 / arm64**. The app name is 「阅读Pro」, and the package name is `io.legado.pro` (it can be installed alongside the official 「阅读」).

It also provides the ability to 「connect to a Feiniu server」: it reads the bookshelf, book sources, and body text directly from [FnReader](https://github.com/TZYLXS/FnReader), so you don't have to re-import a pile of book sources on your phone.

> For older devices running Android 4.4–5.1 (API 19–22), use [yuedu-android4](https://github.com/TZYLXS/yuedu-android4).

## Download and Choosing a Build

| Artifact | Target devices | Notes |
| --- | --- | --- |
| `yuedu_pro_app_5.3.2.1-arm64.apk` | Phones / tablets / TV boxes from 2017 onward (the vast majority) | arm64-v8a, 64-bit native libraries |
| `yuedu_pro_app_5.3.2.1-armv7.apk` | Older 32-bit devices, some low-end TV boxes | armeabi-v7a, prioritizes compatibility |

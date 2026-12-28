---
repo: "appswithlove/updraft-sdk"
name: "updraft-sdk"
description: "Updraft SDK for Android and iOS. Auto update and user feedback for apps distributed with Updraft. Kotlin Multiplatform + Compose Multiplatform."
readmeQualityOk: true
url: "https://github.com/appswithlove/updraft-sdk"
homepage: "https://getupdraft.com/"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
topics: ["android", "compose-multiplatform", "ios", "kotlin-multiplatform", "sdk"]
stars: 6
forks: 3
openIssues: 2
closedIssues: 6
watchers: 6
contributors: 8
recentReleases: 0
createdAt: "2018-10-29T12:51:21Z"
lastCommitAt: "2026-12-28T14:38:16Z"
lastReleaseAt: "2026-04-28T15:13:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 84
undervaluedScore: 51
maintainers: ["michelutke", "yannickpulver"]
openGraphImageUrl: "https://opengraph.githubassets.com/5ad167e49e5fc7c012ac1ca526456592c78faad8c92e58a028a4e519e9ffe0f2/appswithlove/updraft-sdk"
---

# Updraft SDK

The Updraft SDK for Android and iOS, built with Kotlin Multiplatform and Compose Multiplatform.

[Updraft](https://getupdraft.com/) distributes your app builds to testers without app store review. The SDK adds two features to apps distributed with Updraft:

- **Auto update**: users get a prompt when a newer build is available on Updraft.
- **Feedback**: users shake the device (or take a screenshot on iOS), annotate a screenshot, and send feedback straight to your Updraft dashboard.

One SDK serves all app types: native Android (Views or Compose), Kotlin/Compose Multiplatform, and pure Swift iOS apps via an XCFramework. Since 2.0.0 this repository replaces [`updraft-sdk-ios`](https://github.com/appswithlove/updraft-sdk-ios).

Updraft is built by [Apps with love](https://appswithlove.com/) and [Moqod](https://moqod.com/).

## Requirements

- Android: minSdk 23
- iOS: 14.0 or newer
- Kotlin, depending on how you consume the SDK:

| Your app | Required Kotlin |
| --- | --- |
| Java only Android app | none |
| Kotlin Android app | 2.1 or newer |
| KMP / Compose Multiplatform app | 2.2 or newer |
| Swift app via XCFramework | none |

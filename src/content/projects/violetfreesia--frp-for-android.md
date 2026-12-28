---
repo: "violetfreesia/frp-for-android"
name: "frp-for-android"
description: "Fast Reverse Proxy For Android"
originalDescription: "Fast Reverse Proxy For Android"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/violetfreesia/frp-for-android"
language: "Dart"
languages: ["Dart", "Kotlin"]
languagePcts: [56, 44]
stars: 55
forks: 14
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2024-05-03T05:02:38Z"
lastCommitAt: "2026-12-28T14:39:52Z"
lastReleaseAt: "2024-05-03T05:08:22Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 31
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/ca44cd30edcaab37a2230ddfb6cb3a15463a2516902b24abc03281aa8a1b048a/violetfreesia/frp-for-android"
---

# frp-for-android

A native Android `frpc` client written in **Kotlin + Jetpack Compose + Material 3**, with built-in support for **mTLS mutual certificate authentication**, visual rule management, real-time terminal logs, and system Quick Settings tiles.

## Features

* **Native `frpc` core (`arm64-v8a`)**: Through `jniLibs/arm64-v8a/libfrpc.so` + `useLegacyPackaging = true`, it complies with the Android 10+ W^X security execution requirements. Starting and stopping the subprocess fully releases ports and memory, and upgrading the core only requires replacing a single binary.
* **mTLS mutual certificates as a first-class feature**:
  * Supports importing `ca.crt` / `frpc.crt` / `frpc.key` separately via the system file picker;
  * Supports **one-tap import of `.zip` certificate bundles**, automatically recognizing them and writing them to the app's private directory (`0600` permissions, no external storage permission required);
  * Automatically parses and displays the X.509 certificate subject (CN), expiration date, and remaining days.

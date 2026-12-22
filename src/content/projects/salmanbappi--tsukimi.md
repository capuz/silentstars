---
repo: "salmanbappi/Tsukimi"
name: "Tsukimi"
description: "A high-performance, feature-rich manga reader for Android."
readmeQualityOk: true
url: "https://github.com/salmanbappi/Tsukimi"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
stars: 49
forks: 1
openIssues: 2
closedIssues: 3
watchers: 1
contributors: 92
recentReleases: 0
createdAt: "2026-01-29T19:40:20Z"
lastCommitAt: "2026-12-22T08:35:43Z"
lastReleaseAt: "2026-01-30T04:37:25Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 79
undervaluedScore: 44
maintainers: ["salmanbappi", "clquwu", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/779305175ea40d4f2cc6513c1423d6670315497157b6e56b14f5ee4ada502b4a/salmanbappi/Tsukimi"
fundingLinks: ["GITHUB:https://github.com/Kotatsu-Redo"]
---

---

## About

**Tsukimi** is an enhanced fork of [Kotatsu-Redo](https://github.com/Kotatsu-Redo/Kotatsu-Redo) designed to deliver a refined, high-performance manga reading experience on Android—combining 900+ online sources with on-device reading tools, AI-powered translation, and GPU-friendly image upscaling.

## Features

## Downloads

| Channel | Description | Package | Link |
| :--- | :--- | :--- | :--- |
| **Stable** | Recommended builds for everyday reading | `com.tsukimi.app` | [Releases](https://github.com/salmanbappi/Tsukimi/releases/latest) |
| **Preview** | Bleeding-edge builds from the `preview` branch | `com.tsukimi.app.nightly` | [Preview Releases](https://github.com/salmanbappi/tsukimi-preview/releases/latest) |

> Both channels can be installed side by side on the same device. Requires **Android 6.0 (API 23)** or newer.

## Screenshots

### Phone

### Tablet

## Building from Source

```bash
git clone https://github.com/salmanbappi/Tsukimi.git
cd Tsukimi
./gradlew assembleDebug
```

- Requires **JDK 17** and Android SDK matching `compileSdk` in `app/build.gradle`.
- Build variants: `assembleDebug` (Dev), `assembleNightly` (Preview), `assembleRelease` (Stable).

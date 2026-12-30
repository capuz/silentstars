---
repo: "be1ski/vibits"
name: "vibits"
description: "Habit tracker powered by Memos"
readmeQualityOk: true
url: "https://github.com/be1ski/vibits"
homepage: "https://be1ski.github.io/vibits/"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
topics: ["android", "compose-multiplatform", "desktop", "habit-tracker", "ios", "kotlin-multiplatform", "memos", "wasm"]
stars: 12
forks: 0
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 5
recentReleases: 5
createdAt: "2026-01-12T07:54:09Z"
lastCommitAt: "2026-12-30T11:05:51Z"
lastReleaseAt: "2026-12-01T05:27:13Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 88
undervaluedScore: 69
maintainers: ["renovate[bot]", "automatedcolleague"]
openGraphImageUrl: "https://opengraph.githubassets.com/28d1f757847a81d8f246b0fde8039698e094976d623e9d8bda0187ccefcfe14f/be1ski/vibits"
---

# Vibits

Habit tracker powered by [Memos](https://github.com/usememos/memos)

- **Platforms:** Android · iOS · macOS · Windows · Web
- **Modes:** Online (Memos sync) · Offline · Demo
- **Locales:** 🇬🇧 🇪🇸 🇨🇳 🇮🇳 🇸🇦 🇧🇷 🇷🇺 🇺🇦 🇧🇾 🇰🇿 🇺🇿 🇬🇪 🇦🇿 🇰🇬 🇹🇯 🇷🇴 🇹🇲 🇯🇵 🇩🇪 🇫🇷

## macOS

```sh
brew install --cask be1ski/tap/vibits
```

## Highlights
- Kotlin Multiplatform with platform entry points for Android, iOS, desktop, and web
- Compose Multiplatform UI with TEA (Elm Architecture) state management
- Stack — Metro DI, Ktor, Room, kotlinx serialization/datetime
- Quality gates: ktlint, detekt, and Kover coverage reports

## Build & Test
- `./gradlew checkAll` — lint, detekt, compile, tests
- `./gradlew checkJvm` — JVM-only checks
- `./gradlew checkIos` — iOS checks
- `./gradlew koverXmlReport` — coverage report
- `./gradlew screenshotTests` — UI screenshot tests
- `./gradlew generateHeroImage` — hero image generation
- `./gradlew :app:android:assembleRelease` — Android APK
- `./gradlew :app:desktop:packageDmg` — macOS DMG
- `./gradlew :app:desktop:packageMsi` — Windows MSI
- iOS — Xcode project at `app/ios/vibits/vibits.xcodeproj`

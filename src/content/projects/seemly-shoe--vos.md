---
repo: "Seemly-Shoe/Vos"
name: "Vos"
description: "Vos · iOS-style status bar + Atoll island style / lyrics / notifications (LSPosed, OriginOS 7)"
originalDescription: "Vos · 仿 iOS 状态栏 + 原子岛样式 / 歌词 / 通知（LSPosed，OriginOS 7）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Seemly-Shoe/Vos"
language: "Java"
languages: ["Java"]
languagePcts: [89]
topics: ["android", "ios", "lsposed", "originos", "statusbar", "vivo", "xposed"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-19T17:51:52Z"
lastCommitAt: "2026-12-30T11:05:23Z"
lastReleaseAt: "2026-12-30T11:05:29Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 57
maintainers: ["Seemly-Shoe", "JM14128"]
openGraphImageUrl: "https://opengraph.githubassets.com/ab36ba1cdddd2262964574c46b47a5d91a7b39e0eb9f096a4d3944c7b16feee1/Seemly-Shoe/Vos"
---

# Vos

> Enhancements for an iOS-style status bar, Atoll island glass, lyrics, and notifications. For vivo OriginOS 7 (Android 17) + LSPosed.
>
> Current version: **v4.76** (versionCode 478)
>
> Build: `/opt/gradle-9.9.3/bin/gradle assembleRelease` (Gradle 9.9.3 + AGP built-in Kotlin + Jetpack Compose + COUI-Kit)

---

## Features

### Status bar (iOS-style)

- Left clock: 12/24-hour format follows the system, SF Pro Text; supports clock size / font weight and position fine-tuning
- **Two-line time** (optional): a second line below the time shows battery temperature / real-time power consumption; second-line font size adjustable from 9–15 pt
- Right-side icons: signal (single SIM four bars / dual SIM by actual level), network type (5G / 4G / 3G / 2G, can be hidden when connected to Wi‑Fi), Wi‑Fi (1–3 bars by actual RSSI), battery
- Battery states: power saving yellow / charging green (semi-transparent body + charge fill + lightning bolt) / low battery red; automatically switches with the status bar light/dark mode
- Extra status icons: mute / vibrate, headphones and Bluetooth headphone battery, alarm, rotation lock, Do Not Disturb, location, VPN (chain link), personal hotspot;…

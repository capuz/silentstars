---
repo: "candy999/liuli-launcher"
name: "liuli-launcher"
description: "Liuli Launcher: a Liquid Glass-style home screen for Google TV / Android TV, with web wallpapers that accept context parameters (time, weather, lunar calendar, holidays)"
originalDescription: "琉璃 Launcher：Liquid Glass 風格的 Google TV / Android TV 主畫面，支援帶情境參數（時間、天氣、農民曆、節日）的網頁桌布"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/candy999/liuli-launcher"
language: "Java"
languages: ["Java"]
languagePcts: [98]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-06T05:08:15Z"
lastCommitAt: "2026-12-08T13:43:34Z"
lastReleaseAt: "2026-11-22T03:47:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 57
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/344f741d36b6c2e9341633ef6937ef01977861e5bd00f6e2b1aae968547f486c/candy999/liuli-launcher"
---

## What is 2.x

2.x is a full rewrite of the rendering engine: pure Java + OpenGL ES 2.0, with the entire screen drawn on a single GL layer. The CPU computes shapes and colors at full precision into vertices, and the GPU only handles interpolation and texture mapping, so it runs even on the display chips of entry-level TVs.

- Minimum Android 5.0 (1.x requires Android 8).
- To update directly from 1.x: in the old version, go to Settings › About Liuli Launcher › Software update and press OK, or download the APK and install it directly. This overwrites 1.x. Frequently used rows and hidden apps are kept; other settings return to defaults.
- 1.x (Kotlin/Compose, final version 1.3.1) remains on the [`legacy-1.x`](https://github.com/candy999/liuli-launcher/tree/legacy-1.x) branch and is no longer updated.

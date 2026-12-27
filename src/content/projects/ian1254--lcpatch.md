---
repo: "Ian1254/LCPatch"
name: "LCPatch"
description: "An Android localization manager and LSPosed module for Limbus Company, supporting localization download, import, Traditional/Simplified conversion, custom fonts, and one-click apply."
originalDescription: "Android 上的 Limbus Company 漢化管理器與 LSPosed 模組，支援漢化下載、匯入、繁簡轉換、自訂字型與一鍵套用。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Ian1254/LCPatch"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [84]
stars: 8
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-14T11:41:59Z"
lastCommitAt: "2026-12-27T15:42:04Z"
lastReleaseAt: "2026-09-22T12:27:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 52
maintainers: ["Ian1254"]
openGraphImageUrl: "https://opengraph.githubassets.com/dcd8594c7b08c5ed072a55d5b6cb3191e51d42f7ede44bc6e4949d792b40f337/Ian1254/LCPatch"
---

# LCPatch

Limbus Company's Android localization manager, supporting ARM64 devices on Android 9 and above.

[Download stable APK](https://github.com/Ian1254/LCPatch/releases/latest) · [All releases](https://github.com/Ian1254/LCPatch/releases)

## No Root

1. Start [Stellar](https://github.com/roro2239/Stellar/releases/latest) via ADB or wireless debugging, and enable the "Shizuku compatibility layer."
2. In the game, select Japanese or Korean and download the corresponding language resources.
3. In LCPatch, select "No Root," then go to "Overview → Stellar & Permissions" to complete [authorization](https://github.com/Ian1254/LCPatch/blob/HEAD/docs/stellar-backend.md).
4. Under "Settings → Localization → Override language files," select the same language as the game.
5. Download the [no-root localization pack](https://github.com/pzwboy/LocalizeLimbusCompanyForAndroid), or import a ZIP containing `Localize/jp` or `Localize/kr`.

Please finish any major game update first, then tap "Launch Game" from LCPatch's "Overview." Tap the game's title screen to start; if prompted to download language files, confirm the download. Stopping only at the title screen will not trigger an update.

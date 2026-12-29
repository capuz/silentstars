---
repo: "Andrea-lyz/ColorOS-Live-Lyrics-Providers"
name: "ColorOS-Live-Lyrics-Providers"
description: "Lyrics provider plugin for ColorOS-Live-Lyrics-Bridge"
originalDescription: "适用于ColorOS-Live-Lyrics-Bridge的歌词提供器插件"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Andrea-lyz/ColorOS-Live-Lyrics-Providers"
language: "Kotlin"
languages: ["Kotlin", "Java"]
languagePcts: [67, 26]
stars: 8
forks: 11
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 17
recentReleases: 10
createdAt: "2026-08-28T17:01:13Z"
lastCommitAt: "2026-12-29T17:14:58Z"
lastReleaseAt: "2026-11-16T02:30:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 98
undervaluedScore: 74
maintainers: ["Andrea-lyz", "CyberNova2333"]
openGraphImageUrl: "https://opengraph.githubassets.com/9d77041b6e314589226bbaf9e9a66b05d0c93ea007e9f590ffa708e1464e6427/Andrea-lyz/ColorOS-Live-Lyrics-Providers"
---

# ColorOS Live Lyrics Providers

A standalone Root/LSPosed Provider repository for ColorOS lock screen lyrics. All released modules output standard `MediaMetadata["lyricInfo"]`, which ColorOS SystemUI can consume directly. After installing the `io.github.andrealtb.lockscreenlyrics` Bridge, you also get general word-by-word rendering, AOD, a translation button, styling, and compatibility enhancements.

The current v5 release matrix includes 13 installable Providers: 11 player-specific modules, a general player Provider, and the Readify TTS Provider. All modules use the libxposed API 102 entry point, a static scope, and a protective exception strategy. The general Provider's settings app runs independently, and module logic resides only in `system_server`.

Since 5.0, each Provider is released separately under its own version (tag `<module>-v<versionName>`) and distributed through the signed catalog of the Bridge store. Users install and update from the "Store" in the Bridge. Dedicated Providers can also request LSPosed scope with one click from their card. Bridge Releases no longer bundle Provider APKs or ZIPs.

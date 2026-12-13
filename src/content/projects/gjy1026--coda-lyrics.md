---
repo: "GJY1026/coda-lyrics"
name: "coda-lyrics"
description: "Coda player per-line lyrics injection plugin: lyrics scroll line by line on the lock screen, Dynamic Island, and Control Center; switchable between Coda's native lyrics and plugin lyric sources; pure Objective-C, iOS 16.0+, dylib injection."
originalDescription: "Coda 播放器逐句歌词注入插件：锁屏/灵动岛/控制中心随句滚动显示；Coda 原生歌词 / 插件歌词源可切换；纯 Objective-C，iOS 16.0+，dylib 注入。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/GJY1026/coda-lyrics"
language: "Objective-C"
languages: ["Objective-C"]
languagePcts: [98]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-12-12T15:00:27Z"
lastCommitAt: "2026-12-13T18:14:21Z"
lastReleaseAt: "2026-12-13T18:15:04Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 18
maintainers: ["GuoXiaoyang"]
openGraphImageUrl: "https://opengraph.githubassets.com/779916d1f177dfe9422532972e99fcb7128c57867df4debe297b29c8a179e5ca/GJY1026/coda-lyrics"
---

# CodaLyrics · Coda Player Lyrics Enhancement

A per-line lyrics injection plugin for the Coda player: lyrics scroll line by line in system player interfaces such as the lock screen player, the Dynamic Island player, and the Control Center player. The entry point is a "Lyrics Display" button on the left side of the navigation bar of Coda's settings page. The lyrics fetching mode is divided into "Coda Native Lyrics" and "Plugin Lyric Source", which can be switched in the settings.

An iOS lyrics enhancement plugin injected into **Coda** (`wow.caicai.coda`) in the form of a dylib. The plugin writes the current lyric line into the system playback info, so that lyrics scroll line by line in sync with playback progress on system interfaces such as the lock screen player, the Dynamic Island player, and the Control Center player. The subtitle simultaneously shows the song title and artist. It is implemented in pure Objective-C, with zero Swift runtime and zero memory scanning.

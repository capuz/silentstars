---
repo: "isbkch/bloodtv"
name: "bloodtv"
description: "Free IPTV player for Apple Silicon Macs and Android TV, under 5 MB, written in Blood. M3U, Xtream Codes and a TV guide."
readmeQualityOk: true
url: "https://github.com/isbkch/bloodtv"
homepage: "https://bloodtv.isbkch.me"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [76]
topics: ["avfoundation", "blood-lang", "hls", "iptv", "m3u", "macos", "mpeg-ts"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-12-27T17:26:15Z"
lastCommitAt: "2026-12-28T13:53:58Z"
lastReleaseAt: "2026-12-27T19:30:17Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 36
maintainers: ["isbkch"]
openGraphImageUrl: "https://opengraph.githubassets.com/38c3a3ea246b60502f342df2cf89aa6ac44e8eaf97b971569e213d7b13dfdd1f/isbkch/bloodtv"
---

# BloodTV

**A 3.4 MB native macOS & 4.4 MB Android TV IPTV player — powered by a shared [Blood](https://github.com/anomalyco/blood) core.**

Built in [Blood](https://github.com/anomalyco/blood) with native `AVFoundation` / `Metal` / `NSURLSession` on macOS, plus a shared `libbloodtv_core.so` (621 KB ARM64) powering the Android TV Compose + Media3 ExoPlayer APK.

---

## Why BloodTV?

Most desktop IPTV apps either wrap a browser in Electron (150–300 MB, sluggish on huge playlists) or bundle heavyweight media stacks like FFmpeg/VLC (50–120 MB of dylibs). **BloodTV** takes a radically leaner, macOS-native approach inspired by [Bloodstream](https://github.com/erik-kroon/bloodstream):

---
repo: "SakuzyPeng/MacinDecode-Spatial-Player"
name: "MacinDecode-Spatial-Player"
description: "A native Rust spatial audio player for Windows and macOS, supporting AC-4, APAC, and E-AC-3 (OpenJOC)."
originalDescription: "面向 Windows 和 macOS 的原生 Rust 空间音频播放器，支持 AC-4、APAC 和 E-AC-3（OpenJOC）。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/SakuzyPeng/MacinDecode-Spatial-Player"
language: "Rust"
languages: ["Rust"]
languagePcts: [87]
topics: ["ac-4", "audio-player", "rust", "spatial-audio", "windows", "macos", "apac", "dolby-digital-plus", "e-ac-3", "eac3"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-08-31T01:42:22Z"
lastCommitAt: "2026-12-18T09:50:15Z"
lastReleaseAt: "2026-12-13T03:00:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 54
maintainers: ["SakuzyPeng", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1351880757/3bb24e22-c383-4bcb-81d8-c7f5617ecded"
---

# MacinDecode Spatial Player

**Simplified Chinese** · [English](https://github.com/SakuzyPeng/MacinDecode-Spatial-Player/blob/HEAD/README.en.md)

A desktop application for **opening, viewing, and playing AC-4, APAC, and E-AC-3 spatial audio files**. AC-4 and APAC use the project's own decoder, while E-AC-3 uses the experimental third-party decoder OpenJOC bundled with the app. Decoded audio objects can be sent to system spatial audio or headphone binaural rendering, and are also drawn in real time in the 3D scene in the center of the window.

This project was originally named **MacinDecode AC-4 Player**. After adding APAC support it no longer played only AC-4, so it was renamed. Playlists and settings from the old version are automatically carried over on first launch; see [Upgrading from the old version](#从-macindecode-ac-4-player-升级).

> It is not a general-purpose music player: it handles AC-4 / APAC / E-AC-3 `.m4a` and `.mp4` files, raw `.ac4`, `.ec3`, and `.eac3` files, and APAC `.caf` files, and does not play MP3, AAC, or FLAC.

---
repo: "kilroy80/flutter_video_360"
name: "flutter_video_360"
description: "flutter 360 video plugin"
readmeQualityOk: true
url: "https://github.com/kilroy80/flutter_video_360"
homepage: "https://pub.dev/packages/video_360"
language: "Swift"
languages: ["Swift", "Dart", "Kotlin"]
languagePcts: [45, 28, 25]
stars: 15
forks: 21
openIssues: 11
closedIssues: 10
watchers: 3
contributors: 5
recentReleases: 0
createdAt: "2021-05-13T05:59:16Z"
lastCommitAt: "2026-12-28T12:14:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 65
undervaluedScore: 55
maintainers: ["kilroy80"]
openGraphImageUrl: "https://opengraph.githubassets.com/bf2d84dbd3354bd4fb6aba22fd2bb5d636bb28d31f38c5844bc527ec7103a991/kilroy80/flutter_video_360"
---

# video_360

Play equirectangular 360° videos in Flutter. Drag to look around, or move your phone to change the viewing direction. Use `WebUri` for a video served over the network and `FileUri` for a video stored on a mobile device.

[Quick start](#quick-start) · [Local files](#local-files-on-android-and-ios) · [Controls](#playback-controls) · [Web setup](#web-setup) · [Full sample](#full-sample) · [Example app](https://github.com/kilroy80/flutter_video_360/blob/HEAD/example/lib/main.dart)

## Supported features

| Feature | Android | iOS | Web |
| --- | --- | --- | --- |
| MP4 and HLS (`.m3u8`) via `WebUri` | Yes | Yes | Yes |
| Local MP4 via `FileUri` | Yes | Yes | No |
| Drag to look around | Touch | Touch | Touch or mouse |
| Optional motion controls | Yes | Yes | No |
| Play, pause, seek, loop and progress updates | Yes | Yes | Yes |
| Display controls | Orientation | Orientation | Browser fullscreen |

Playback depends on the codecs supported by the device or browser.

## Quick start

Use Flutter 3.47.0 or later with Dart 3.13.0 or later in the 3.x series. Target Android 7.0 (API 24) or later, iOS 15.0 or later, or a browser with WebGL 2.

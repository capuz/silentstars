---
repo: "AksharP5/yt-music-gpui"
name: "yt-music-gpui"
description: "Native YouTube Music client for Linux, macOS and Windows, built with Rust and GPUI"
readmeQualityOk: true
url: "https://github.com/AksharP5/yt-music-gpui"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["gpui", "linux", "music-player", "omarchy", "rust", "youtube-music", "macos"]
stars: 14
forks: 4
openIssues: 0
closedIssues: 10
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-15T06:12:50Z"
lastCommitAt: "2026-12-29T18:07:13Z"
lastReleaseAt: "2026-11-17T15:21:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 58
maintainers: ["AksharP5"]
openGraphImageUrl: "https://opengraph.githubassets.com/e03b95d0a5a343c6f13cd0c023f645fbdaa8c03ed291544b19405dae0f145f54/AksharP5/yt-music-gpui"
---

# YouTube Music GPUI

A native YouTube Music client for Linux, macOS and Windows. Built with Rust, GPUI and libmpv.

[Download](https://github.com/AksharP5/yt-music-gpui/releases/latest) · [Install](#install) · [Shortcuts](#keyboard-shortcuts) · [Build](https://github.com/AksharP5/yt-music-gpui/blob/HEAD/CONTRIBUTING.md#setup)

## Performance

| Cached Home visible | Start playback | Switch tracks |
| :---: | :---: | :---: |
| **304 ms** | **52 ms** | **50 ms** |

Medians for v0.2.103 in Linux guest mode. Playback uses local test audio and excludes network time. [Test setup and streaming results](https://github.com/AksharP5/yt-music-gpui/blob/HEAD/docs/performance.md#startup-and-playback)

## Install

### Linux

Requires x86_64 Linux, glibc 2.39 or newer and a working Vulkan driver.

For in-app updates on Arch, Omarchy and other distributions, run the [home-folder installer](https://github.com/AksharP5/yt-music-gpui/blob/main/install.sh) from a desktop session.

```sh
curl -fsSL https://github.com/AksharP5/yt-music-gpui/releases/latest/download/install.sh | sh
```

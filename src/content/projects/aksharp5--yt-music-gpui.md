---
repo: "AksharP5/yt-music-gpui"
name: "yt-music-gpui"
description: "Native YouTube Music client for Linux and macOS, built with Rust and GPUI"
readmeQualityOk: true
url: "https://github.com/AksharP5/yt-music-gpui"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["gpui", "linux", "music-player", "omarchy", "rust", "youtube-music", "macos"]
stars: 12
forks: 4
openIssues: 0
closedIssues: 10
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-15T06:12:50Z"
lastCommitAt: "2026-12-27T16:38:56Z"
lastReleaseAt: "2026-11-17T15:21:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 61
maintainers: ["AksharP5"]
openGraphImageUrl: "https://opengraph.githubassets.com/b8262873a1873707eafd838ac7dac4589f93f3e799c4b60729a1f8ed14989bab/AksharP5/yt-music-gpui"
---

# YouTube Music GPUI

A native YouTube Music client for Linux, macOS and Windows. Built with Rust, GPUI and libmpv.

[Download](https://github.com/AksharP5/yt-music-gpui/releases/latest) · [Install](#install) · [Shortcuts](#keyboard-shortcuts) · [Build](https://github.com/AksharP5/yt-music-gpui/blob/HEAD/CONTRIBUTING.md#setup)

## Performance

| First frame | Resume playback | Next song |
| :---: | :---: | :---: |
| **243 ms** | **138 ms** | **14 ms** |

Linux guest mode medians. [Full benchmarks](https://github.com/AksharP5/yt-music-gpui/blob/HEAD/docs/performance.md)

## Install

### Linux

Requires x86_64 Linux, glibc 2.39 or newer and a working Vulkan driver.

For in-app updates on Arch, Omarchy and other distributions, run the [home-folder installer](https://github.com/AksharP5/yt-music-gpui/blob/main/install.sh) from a desktop session.

```sh
curl -fsSL https://github.com/AksharP5/yt-music-gpui/releases/latest/download/install.sh | sh
```

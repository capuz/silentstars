---
repo: "Flake-Shell/Husky-Panel"
name: "Husky-Panel"
description: "A monolithic bar for Linux desktop"
readmeQualityOk: true
url: "https://github.com/Flake-Shell/Husky-Panel"
language: "C++"
languages: ["C++", "QML"]
languagePcts: [53, 40]
topics: ["linux", "linux-shell", "wayland-bar", "hyprland", "kde-plasma-6", "niri", "status-bar", "wayland", "wlroots"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-02-12T18:55:24Z"
lastCommitAt: "2026-12-12T18:57:12Z"
lastReleaseAt: "2026-09-01T11:56:58Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 74
undervaluedScore: 28
maintainers: ["CharOfString"]
openGraphImageUrl: "https://opengraph.githubassets.com/a38781322488c50d36707419c374f5e3af7479557c63466d7ea75f1c6665a586/Flake-Shell/Husky-Panel"
---

[简体中文](https://github.com/Flake-Shell/Husky-Panel/blob/HEAD/README.zh.md) | English

VERSION 1.0.0

    

  

    A monolithic status bar for Linux desktop.
    
    

## About The Project
`HuskyPanel` is another shell bar panel for Linux Wayland session. This is an experimental project that uses Qt Quick (QML) to bring a Material Design 3 styled UI to your desktop environment.

Currenty we are focusing on KWin/KDE Plasma 6.

### Built With
* Qt 6.5+
* Layer-Shell-Qt
* Abseil
* Google Test
* Libdbusmenu
* Material-Color-Utilities
* QWindowKit
* KDE Framework 6
* KServices
* PulseAudio (libpulse)

## Getting Started
Ensure that you have Qt version 6.5+ avaliable in your system. This bar uses a new API provided by Qt 6.5+ to aware the change in light/dark scheme. Without the proper version of Qt, the bar could NOT be complied.

Currently only Plasma 6 is supported, we recommend you to login a Plasma 6.5 session to use this bar. Wlroots WM support is planned.

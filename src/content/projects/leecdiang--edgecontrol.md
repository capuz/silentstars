---
repo: "leecdiang/EdgeControl"
name: "EdgeControl"
description: "EdgeControl — two edges, two controls. A macOS menu-bar utility mapping physical trackpad edge-ingress gestures to continuous volume/brightness control. Offline, no telemetry."
readmeQualityOk: true
url: "https://github.com/leecdiang/EdgeControl"
homepage: "https://github.com/leecdiang/EdgeControl/releases/latest"
language: "Swift"
languages: ["Swift"]
languagePcts: [79]
topics: ["brightness", "gesture", "haptics", "macos", "menu-bar", "swift", "trackpad", "volume-control"]
stars: 27
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-16T17:13:30Z"
lastCommitAt: "2026-12-29T13:40:22Z"
lastReleaseAt: "2026-08-18T02:56:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 26
maintainers: ["leecdiang"]
openGraphImageUrl: "https://opengraph.githubassets.com/26d2b0b68c0160c84b0f31b6d192d0311d8c72c2d34c8463e4a6324421fed678/leecdiang/EdgeControl"
---

## Install

Download the DMG above, open it and drag EdgeControl into Applications. You can also install it with [Homebrew](https://github.com/leecdiang/homebrew-edgecontrol).

```sh
brew install --cask leecdiang/edgecontrol/edgecontrol
```

EdgeControl requires macOS 13 or later. The app uses an ad hoc signature and hasn’t been notarized by Apple. For a manual install, compare the DMG’s SHA-256 with the [cask](https://github.com/leecdiang/homebrew-edgecontrol/blob/main/Casks/edgecontrol.rb).

## Try it

1. Rest one finger on the palm rest just to the left of the trackpad.
2. Slide onto the trackpad and immediately turn upward along the edge to raise the volume. Slide down to lower it.
3. Lift your finger and try the right edge for brightness.

The adjustment starts at the current value, wherever you enter. Starting inside the trackpad leaves the pointer free to move normally. If a second finger touches the pad, lift both fingers to start again.

## Make it yours

Open **Settings** from the menu bar. Each edge can control volume, adjust brightness or stay off.

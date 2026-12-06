---
repo: "sadlywoke/colordwm"
name: "colordwm"
description: "System-wide 3D LUT color calibration for Windows 11, per monitor, HDR aware, MPO safe"
readmeQualityOk: true
url: "https://github.com/sadlywoke/colordwm"
language: "C++"
languages: ["C++", "C#"]
languagePcts: [44, 38]
topics: ["dwm", "3d-lut", "color-calibration", "hdr", "icc", "lut", "windows", "windows-11"]
stars: 42
forks: 1
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 8
recentReleases: 1
createdAt: "2026-03-13T15:10:05Z"
lastCommitAt: "2026-12-06T12:29:39Z"
lastReleaseAt: "2026-12-06T12:29:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 19
maintainers: ["sadlywoke"]
openGraphImageUrl: "https://opengraph.githubassets.com/fbf471d6f718b2bb2e85084c06966f454b1488d97bad9af73506d43eaa4111a1/sadlywoke/colordwm"
discussionCount: 0
---

# colordwm

Apply 3D LUT color calibration to your whole Windows desktop - per monitor, on every modern Windows 11 build.

Current Version: v1.0.9

A maintained fork of [ledoge/dwm_lut](https://github.com/ledoge/dwm_lut), kept alive through every DWM change Microsoft ships.

## Why this fork

- **Works on 26H2, 25H2, 24H2 and 23H2** - signatures and hooks are rebuilt per DWM revision, not per marketing name.
- **Multi-monitor and multi-GPU** - every display gets its own LUT, reliably.
- **HDR/SDR aware** - handles switching and primary context matching correctly.
- **Survives fullscreen** - patches `OverlayTestMode` (MPO/DirectFlip) so LUTs don't drop out in games and video.
- **Real `.cube` parser** - handles DisplayCAL and Resolve output, negative values, float data.
- **Crash-safe hooks** - a bad frame is skipped instead of taking down the compositor.

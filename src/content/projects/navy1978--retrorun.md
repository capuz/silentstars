---
repo: "navy1978/retrorun"
name: "retrorun"
description: "libretro frontend for Anbernic devices"
readmeQualityOk: true
url: "https://github.com/navy1978/retrorun"
language: "C++"
languages: ["C++", "C"]
languagePcts: [70, 28]
stars: 13
forks: 11
openIssues: 1
closedIssues: 24
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2021-05-14T04:49:20Z"
lastCommitAt: "2026-12-28T14:27:30Z"
lastReleaseAt: "2026-07-20T07:16:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 95
undervaluedScore: 68
maintainers: ["navy1978"]
openGraphImageUrl: "https://opengraph.githubassets.com/932c80488737b904e33a7db6e5f0efb35121f4bac18228b26e44ab109a620009/navy1978/retrorun"
---

# RetroRun

RetroRun is a lightweight libretro frontend for Linux handhelds and macOS.
It supports software and OpenGL/OpenGL ES cores, save states, an on-screen
menu, RetroAchievements and screen decorations.

## Version 3.2.6

- Fix threaded N64 input, shutdown and ARM64 core compatibility.
- Correct portrait viewports and keep screenshots and state previews upright.
- Improve DOSBox Pure startup, stock PCSX compatibility and OSD themes.

See [changelog.txt](https://github.com/navy1978/retrorun/blob/HEAD/changelog.txt) for release history.

## Backends

| Target | Backend | Output |
| --- | --- | --- |
| Supported Linux handhelds | Native GO2/DRM | `retrorun` |
| Linux handhelds and desktops | SDL2 + OpenGL ES | `retrorun-sdl2` |
| macOS | SDL2 + Desktop OpenGL | `retrorun` |

The native backend supports Anbernic RG351M, RG351P, RG351V, RG351MP,
RG552, RG503, RG353M, RG353V and RG ARC-D, plus Miniloong Pocket 1.
SDL2 compatibility depends on the device and distribution.

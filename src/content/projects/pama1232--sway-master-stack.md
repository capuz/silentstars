---
repo: "pama1232/sway-master-stack"
name: "sway-master-stack"
description: "A lightweight DWM-style master/stack tiling daemon for Sway (ISO C23)"
readmeQualityOk: true
url: "https://github.com/pama1232/sway-master-stack"
language: "C"
languages: ["C", "Shell"]
languagePcts: [62, 27]
topics: ["c23", "dwm", "linux", "sway", "swaywm", "tiling-window-manager", "wayland", "window-manager"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-10-15T19:21:35Z"
lastCommitAt: "2026-12-13T19:21:08Z"
lastReleaseAt: "2026-12-13T17:48:20Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 47
maintainers: ["pama1232"]
openGraphImageUrl: "https://opengraph.githubassets.com/6e4367c737d471fe7048aef7de7700c765e94beb10d0a8a3f30802b1fd25f6a9/pama1232/sway-master-stack"
---

# sway-mstack

English | [Русский](https://github.com/pama1232/sway-master-stack/blob/HEAD/README_ru.md)

> **Note**
>
> The demo was recorded in **SwayFX** with `animation_duration_ms 200`.
> Vanilla Sway can show a one-frame step when a window opens or closes.
> Swapping existing windows does not flicker; SwayFX only smooths the
> appearance and disappearance of windows.

Automatic master/stack tiling for Sway, implemented as a small IPC daemon.
Sway has manual tiling: you split, move and resize containers yourself.
`sway-mstack` adds the missing layout. One window becomes the master on the
left, the rest go into a stack on the right, and the standard `move` bindings
give you dwm-style zoom. The daemon runs as a normal Sway client, talks over
`$SWAYSOCK`, and does not patch the compositor or require new keybindings.

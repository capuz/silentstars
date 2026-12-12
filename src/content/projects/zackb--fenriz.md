---
repo: "zackb/fenriz"
name: "fenriz"
description: "Fast, stable tiling Wayland compositor"
readmeQualityOk: true
url: "https://github.com/zackb/fenriz"
language: "C++"
languages: ["C++"]
languagePcts: [80]
topics: ["compositor", "linux", "wayland"]
stars: 23
forks: 1
openIssues: 1
closedIssues: 13
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-07-03T22:47:57Z"
lastCommitAt: "2026-12-12T21:28:54Z"
lastReleaseAt: "2026-08-13T03:01:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 96
undervaluedScore: 39
maintainers: ["zackb"]
openGraphImageUrl: "https://opengraph.githubassets.com/26956fc2a4d46d3017ba891efc881d4afbc5bd5a66283664dcd14856d06ea5e5/zackb/fenriz"
fundingLinks: ["GITHUB:https://github.com/zackb"]
---

# fenriz

A fast, stable tiling Wayland compositor with a backside.

A compositor that is small, fast, and stays out of the way. Performance and stability are the primary goals over
tons of features and eye-candy. It tiles your windows, reads a config file, speaks a small [IPC](https://github.com/zackb/fenriz/blob/HEAD/docs/IPC.md), 
and pairs windows that can flip!

Built on [wlroots](https://gitlab.freedesktop.org/wlroots/wlroots) and [SceneFX](https://github.com/wlrfx/scenefx).

## Goals

- Great tiling support: dwindle BSP and scrolling layouts, floating, fullscreen, pinned, and per-window rules.
- As performant as possible, with a small codebase, minimal dependencies, and extremely low resource use.
- Stable and predictable: no surprises, no crashes, no memory leaks, no breaking changes every other release.
- Perfect multi-monitor and clamshell support out of the box (see [Multi-monitor and Clamshell](#multi-monitor-and-clamshell)).
- Integration with existing Wayland tools: quickshell, swaybar, waybar, wlogout, wdisplays, wlr-randr, etc.

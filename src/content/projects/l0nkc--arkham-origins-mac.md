---
repo: "L0nkC/arkham-origins-mac"
name: "arkham-origins-mac"
description: "Batman: Arkham Origins natively on Apple Silicon Macs — builds from your own GOG/Steam copy (static recompilation, D3D11/D3D9→Metal)"
readmeQualityOk: true
url: "https://github.com/L0nkC/arkham-origins-mac"
language: "C"
languages: ["C", "Objective-C"]
languagePcts: [48, 42]
stars: 58
forks: 3
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-30T19:32:01Z"
lastCommitAt: "2026-12-22T20:12:03Z"
lastReleaseAt: "2026-12-07T08:07:47Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 23
maintainers: ["L0nkC"]
openGraphImageUrl: "https://opengraph.githubassets.com/57c8bd2d3b6beac020098a3c050c9932ce643afe78c5951e5c134d8872067c5a/L0nkC/arkham-origins-mac"
---

# Batman: Arkham Origins for Apple Silicon

Play the PC version of **Batman: Arkham Origins** natively on an Apple Silicon Mac: no Wine,
CrossOver, Rosetta or virtual machine. The game's x86 code is translated to native ARM64 code
on your Mac, and its Direct3D 11 graphics run on Metal, including tessellation and NVIDIA's
HBAO+ ambient occlusion and soft shadows (the game's "DX11 Enhanced" options). The original
Direct3D 9 renderer from version 1 is still there as an option.

No game files are included. You need your own copy of the game from **GOG** or **Steam**.

> **Warning**
>
> **This port is experimental.** It is a hobby project and not every part of the game has been
> tested. Expect occasional graphics glitches or crashes, and please
> [report problems](https://github.com/L0nkC/arkham-origins-mac/issues) with the log file (see
> [Troubleshooting](#troubleshooting)).
>
> **Performance varies a lot between Mac models.** The game leans heavily on single-core CPU
> speed, so chip generation matters more than GPU core count: a newer base chip can run it
> faster than an older Pro or Max. Tune the settings for your Mac (see [Playing](#playing)).

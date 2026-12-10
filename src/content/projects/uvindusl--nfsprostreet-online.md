---
repo: "uvindusl/NFSProStreet_online"
name: "NFSProStreet_online"
description: "Static recompilation of Need for Speed: ProStreet (2007): x86 -> C, running natively on a hand-written Win32 / Direct3D 9 high-level emulation layer. Bring your own game."
readmeQualityOk: true
url: "https://github.com/uvindusl/NFSProStreet_online"
homepage: "https://uvindusl.github.io/NFSProStreet_online/"
language: "C"
languages: ["C", "TypeScript"]
languagePcts: [62, 23]
topics: ["d3d9", "game-port", "need-for-speed", "prostreet", "reverse-engineering", "static-recompilation", "x86-recompilation", "nfs-prostreet", "recompiler"]
stars: 10
forks: 5
openIssues: 3
closedIssues: 1
watchers: 1
contributors: 4
recentReleases: 1
createdAt: "2026-11-09T18:40:57Z"
lastCommitAt: "2026-12-10T18:43:31Z"
lastReleaseAt: "2026-12-09T15:44:29Z"
status: "newborn"
tags: ["hidden_gem", "funded"]
healthScore: 85
undervaluedScore: 52
maintainers: ["uvindusl", "HarinduVihan", "vitorinii"]
openGraphImageUrl: "https://opengraph.githubassets.com/76f109da70d66ae0b050822e5b782b7cab9243b74065007f6cece50fc0930a3e/uvindusl/NFSProStreet_online"
fundingLinks: ["GITHUB:https://github.com/uvindusl", "GITHUB:https://github.com/HarinduVihan"]
discussionCount: 1
---

# Need for Speed: ProStreet — static recompilation

An experimental, from-scratch **static recompilation** of the 2007 PC game *Need for Speed: ProStreet*. The game's x86 code is lifted to C, compiled for native and WebAssembly targets, and runs on a hand-written Win32 / Direct3D 9 / D3DX HLE runtime.

## Play or contribute

- **Play the hosted build:** no game copy is required.
- **Contribute to development:** you must own a legal copy of *Need for Speed: ProStreet*. Game-derived files stay local and are git-ignored.

This repository contains no game code, game data, shaders, or Microsoft DLLs.

> Not affiliated with or endorsed by Electronic Arts. *Need for Speed* and *ProStreet* are trademarks of Electronic Arts Inc.

## Status

- **Browser:** playable with WebGPU. Menus, cars, tracks, audio, saves, and Race Day are working.
- **Native:** boots headlessly. The interactive window and native audio are still in progress.

See [`docs/milestones.md`](https://github.com/uvindusl/NFSProStreet_online/blob/HEAD/docs/milestones.md) for detailed status and verification commands.

Known limitations:

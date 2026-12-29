---
repo: "PipeKnight/tokyo-xtreme-racer-drift-2"
name: "tokyo-xtreme-racer-drift-2"
description: "Kaido Racer 2 / Tokyo Xtreme Racer Drift 2: Windows launcher that builds locally from your own PlayStation 2 disc image using ps2-native-recomp. Japanese title: Kaido: Touge no Densetsu (KAIDO -峠の伝説-)."
readmeQualityOk: true
url: "https://github.com/PipeKnight/tokyo-xtreme-racer-drift-2"
language: "Python"
languages: ["Python", "PowerShell"]
languagePcts: [53, 23]
stars: 7
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-15T12:53:46Z"
lastCommitAt: "2026-12-29T22:49:01Z"
lastReleaseAt: "2026-12-17T20:31:58Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 45
maintainers: ["PipeKnight"]
openGraphImageUrl: "https://opengraph.githubassets.com/3e78259d88d33b0c471d28ef7ee8f7bc20d2aaf8e54addd34f98bfe2ce7c9e21/PipeKnight/tokyo-xtreme-racer-drift-2"
---

# Tokyo Xtreme Racer Drift 2

**[Download the Windows x64 EXE](https://github.com/PipeKnight/tokyo-xtreme-racer-drift-2/releases/download/v1.0.2/TXRDrift2Recomp-Windows-x64.exe)** · [Easy Setup ZIP](https://github.com/PipeKnight/tokyo-xtreme-racer-drift-2/releases/download/v1.0.2/TXRDrift2Recomp-v1.0.2-Windows-x64.zip) · [v1.0.2 release notes](https://github.com/PipeKnight/tokyo-xtreme-racer-drift-2/releases/tag/v1.0.2)

Prepare a native runner from your own PlayStation 2 disc with [ps2-native-recomp](https://github.com/exoteric33/ps2-native-recomp/tree/157e1781de61c1b338986a8f6350024838c048f1). The launcher, patches and tests build on the R: Racing Evolution and WRC projects. Keep the game, generated code, cache, logs and memory cards in ignored local storage.

## Changes in v1.0.2

On Windows, if Direct3D 12 falls back to the older FXC shader compiler, startup now skips shaders for unused resolutions. The first manual switch to a different scale can take longer. Auto keeps its fast return to 1×. DXC, Vulkan and Metal keep their existing behavior.

[Release files](https://github.com/PipeKnight/tokyo-xtreme-racer-drift-2/releases/tag/v1.0.2)

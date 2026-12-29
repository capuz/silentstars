---
repo: "QuaDevTeam/QuaEngine"
name: "QuaEngine"
description: "TypeScript & Rust visual novel engine with QuaScript, Electron authoring studio, and Web, Godot, Unity, Cocos, and Native runtimes."
readmeQualityOk: true
url: "https://github.com/QuaDevTeam/QuaEngine"
homepage: "https://quaengine.com"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [61, 31]
topics: ["game-development", "game-engine", "electron", "interactive-fiction", "quaengine", "rust", "typescript", "visual-novel", "visual-novel-engine"]
stars: 6
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2025-07-30T17:56:29Z"
lastCommitAt: "2026-12-29T17:39:36Z"
lastReleaseAt: "2026-12-10T15:40:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 89
maintainers: ["backrunner"]
openGraphImageUrl: "https://opengraph.githubassets.com/5a06b463addc114f6525038b83b51f46a5a1cc73809fa8d03f753ad5ceb8fe84/QuaDevTeam/QuaEngine"
discussionCount: 0
---

QuaScript stories · Plugin-based staging · Web / Cocos / Godot / Unity / Native

QuaEngine separates **engine-owned narrative state** from **stateless multi-target renderers**. Write stories in **QuaScript** and **TypeScript**, compose features through plugins, and deploy the same project to **Web, Cocos Creator, Godot, Unity, or Native**—backed by an integrated Electron Editor and a dedicated UI, audio, and video ecosystem.

```qs
@SetBackground('bg/station-night.png', { transition: { type: 'fade', duration: 400 } })
@PlayBGM('bgm/night-grid.ogg', { loop: true, fadeInMs: 600 })
The station lights come back one row at a time.
```

## Ecosystem

QuaEngine pairs its narrative core with three standalone, cross-engine companion modules (linked as Git submodules and integrated into Quack and all render targets):

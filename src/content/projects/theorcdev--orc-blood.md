---
repo: "TheOrcDev/orc-blood"
name: "orc-blood"
description: "An open-source 3D game engine for coding agents. Say what you want to play, and your agent builds it. Early version."
readmeQualityOk: true
url: "https://github.com/TheOrcDev/orc-blood"
homepage: "https://www.orcblood.dev"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [90]
topics: ["3d", "ai-agents", "browser-games", "coding-agents", "game-engine", "gamedev", "wasm", "webgpu"]
stars: 36
forks: 11
openIssues: 9
closedIssues: 4
watchers: 2
contributors: 4
recentReleases: 2
createdAt: "2026-12-26T22:39:00Z"
lastCommitAt: "2026-12-29T16:59:02Z"
lastReleaseAt: "2026-12-29T15:53:17Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 81
undervaluedScore: 41
maintainers: ["TheOrcDev", "petercr", "BriyanPatel"]
openGraphImageUrl: "https://opengraph.githubassets.com/27d04e4f391a4d22d1da340060b989d4e16bb57aa456b0819a55e4417bcef891/TheOrcDev/orc-blood"
---

ORC BLOOD is a game engine for coding agents, written in [Blood](https://blood-lang.org/). Your agent writes the game, looks at pictures of it, plays it and checks it. There is no editor: everything goes through files and one command, `orc`. Today you play in your browser and say what should be different.

The engine core and your game are pure Blood (`caps: []`): they write a portable drawing command stream and WGSL shaders, and are not tied to the browser. What ships in `orc` today is the built-in WebGPU browser runner (`cli/web/`) and a headless software renderer (`orc see`). A native desktop or other host is meant to run the same games by reading [`cli/CONTRACT.md`](https://github.com/TheOrcDev/orc-blood/blob/HEAD/cli/CONTRACT.md), without changing game code; no native desktop runner ships in `orc` yet.

Two small games come with the engine, for you to play and to build on: **Slipstream**, a ship that flies through 24 gates between rocks, and **Sun Court**, a fox that lights four pads and jumps the beams. `orc see` took their pictures.

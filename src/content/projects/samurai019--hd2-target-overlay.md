---
repo: "Samurai019/HD2-Target-Overlay"
name: "HD2-Target-Overlay"
description: "Helldivers 2 target minimap overlay mod, build scripts and research"
originalDescription: "Helldivers 2 target minimap overlay mod, build scripts and research"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Samurai019/HD2-Target-Overlay"
language: "Lua"
languages: ["Lua", "Python"]
languagePcts: [53, 47]
stars: 25
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 7
createdAt: "2026-09-28T09:41:31Z"
lastCommitAt: "2026-12-29T17:04:39Z"
lastReleaseAt: "2026-12-28T18:04:29Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 54
undervaluedScore: 22
maintainers: ["Samurai019"]
openGraphImageUrl: "https://opengraph.githubassets.com/d89495259a9294244e64b7d0276bc5590027b45a4d808b0a64461b870a2133ce/Samurai019/HD2-Target-Overlay"
---

> **New release (for the current game version):** After the game removed its built-in LuaJIT / FFI, the completely rewritten **v2.x (MDL3 pure Lua 5.1 version, zero FFI / zero memory reading)** is stored separately in the [`mdl3-v2/`](https://github.com/Samurai019/HD2-Target-Overlay/blob/HEAD/mdl3-v2/) directory. See [mdl3-v2/README.md](https://github.com/Samurai019/HD2-Target-Overlay/blob/HEAD/mdl3-v2/README.md) or go to [Releases](https://github.com/Samurai019/HD2-Target-Overlay/releases) to download `Target-Overlay-2.15.0-MDL3.zip`.
>
> Below is the historical archive for the old version **1.3.7** (based on the old client `1.8.46015.0` and LuaJIT FFI).

---

A target marker mod for *Helldivers 2* minimap. It overlays the positions of bug nests, outposts, side missions, super credits, medals and main-story black boxes on the original minimap to help players find targets.

The overlay scales and pans with the minimap and is shown only when the map is open. Markers can display above spore fog. Game data access is read-only; it does not modify the original discovery state, mission progress, rewards or fog.

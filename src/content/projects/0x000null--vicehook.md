---
repo: "0x000NULL/vicehook"
name: "vicehook"
description: "ViceHook: GTA VI (GTA 6) script hook, .asi plugin loader and trainer (ViceMenu mod menu) for offline story mode on the Xbox Series build on PC. Lua mods, native console, call tracer, spawning SDK."
readmeQualityOk: true
url: "https://github.com/0x000NULL/vicehook"
homepage: "https://projects.ethanaldrich.net/vicehook/"
language: "C++"
languages: ["C++"]
languagePcts: [66]
topics: ["gta6", "gtavi", "modding", "script-hook", "trainer", "asi-loader", "cpp", "gta-6", "gta-vi", "mod-menu"]
stars: 177
forks: 28
openIssues: 12
closedIssues: 16
watchers: 5
contributors: 13
recentReleases: 10
createdAt: "2026-11-30T21:45:36Z"
lastCommitAt: "2026-12-22T20:06:24Z"
lastReleaseAt: "2026-12-11T17:50:02Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "release_machine"]
healthScore: 91
undervaluedScore: 33
maintainers: ["0x000NULL"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1478483229/6bdca032-8d57-472c-82ef-b809e21350fe"
discussionCount: 11
---

# ViceHook: GTA VI script hook, .asi loader and trainer

[中文说明](https://github.com/0x000NULL/vicehook/blob/HEAD/README.zh-CN.md)

ViceHook is a script hook for GTA VI. It does what Script Hook V does for GTA V. It loads `.asi` plugins and Lua mods
into the game and gives plugin writers the game's natives. It also comes with ViceMenu, a mod menu.
[Kerosene](https://github.com/ACDevkit/Kerosene) is built on it, and it runs plugins and scripts made for VISE.

**Play:** [install](#install) (download, run `install.bat`, press F4). **Write a mod:** [Lua, no compiler](#lua-mods) or
[a plugin](#writing-plugins). **What runs on it:** [docs/COMPAT.md](https://github.com/0x000NULL/vicehook/blob/HEAD/docs/COMPAT.md).

It works on offline story mode only. The game build is Xbox Series v1.0.2.1 (`game_scarlett_master.exe`, PE timestamp
`1794606036`). You run that build on a PC under an Xbox compatibility layer. Nothing in it touches online play.

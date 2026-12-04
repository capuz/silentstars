---
repo: "letilav0/VISE"
name: "VISE"
description: "VI Script Extender: open C/C++ (.asi) and Luau modding framework for GTA VI"
readmeQualityOk: true
url: "https://github.com/letilav0/VISE"
language: "C++"
languages: ["C++"]
languagePcts: [88]
topics: ["cpp", "gta6", "gtavi", "luau", "modding", "script-extender", "windows"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-03T22:36:32Z"
lastCommitAt: "2026-12-04T20:30:22Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 34
maintainers: ["letilav0"]
openGraphImageUrl: "https://opengraph.githubassets.com/0698ed00c362635e9fbe9a633dbd6510d1ad20cacdcc8b1edbd91d15bc2c7d97/letilav0/VISE"
---

[Overview](#overview) &nbsp;&middot;&nbsp;
[Status](#implementation-status) &nbsp;&middot;&nbsp;
[Architecture](#architecture) &nbsp;&middot;&nbsp;
[Writing a Mod](#writing-a-mod) &nbsp;&middot;&nbsp;
[Building & Testing](#building--testing) &nbsp;&middot;&nbsp;
[Documentation](#documentation)

---

> **Important**
>
> **Live In-Game Execution Verified (`1.0.2.1`).**
> VISE's drop-in `xinput1_4.dll` -> `vise_core.dll` stack is verified live inside GTA VI `1.0.2.1` (`game_scarlett_master.exe`), hooking the real game script thread (`0x03DE2550`), verifying **347/347** native handlers in live memory (`verified=347, skipped=0`), and executing hot-reloadable Luau mods (`CLOCK::SET_CLOCK_TIME`, `MAP::_GET_WAYPOINT_COORDS` + Teleport to Waypoint, `WEAPON::_SET_PED_INFINITE_AMMO_ALL`, `ENTITY::GET_ENTITY_COORDS`, etc.) with zero faults.

## Overview

**VISE** (*VI Script Extender*) is an open MIT-licensed C/C++ (`.asi`) and Luau modding framework designed for offline single-player GTA VI.

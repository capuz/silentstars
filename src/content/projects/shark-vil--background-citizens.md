---
repo: "Shark-vil/background-citizens"
name: "background-citizens"
description: "Background NPCs - Official | This is a simple addon that spawns NPCs on the map and makes them move between pre-set points."
readmeQualityOk: true
url: "https://github.com/Shark-vil/background-citizens"
homepage: "https://steamcommunity.com/sharedfiles/filedetails/?id=2341497926"
language: "Lua"
languages: ["Lua"]
languagePcts: [96]
topics: ["garrys-mod", "garrysmod", "garrysmod-addon", "glua", "gmod", "gmod-addon", "gmod-lua", "gmodaddon", "gmodlua", "lua"]
stars: 16
forks: 6
openIssues: 1
closedIssues: 23
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2020-12-30T03:23:45Z"
lastCommitAt: "2026-12-19T09:27:32Z"
lastReleaseAt: "2021-02-22T07:54:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "funded"]
healthScore: 97
undervaluedScore: 72
maintainers: ["Shark-vil"]
openGraphImageUrl: "https://opengraph.githubassets.com/e792be95017153641aecbc842d1ddd6558b4417cff95764adcad591276e5cebc/Shark-vil/background-citizens"
fundingLinks: ["CUSTOM:https://boosty.to/sharkvil"]
---

# Background NPCs

## Requirements
No other addons are required: since version 2.0 the addon no longer depends on SLibrary.

Optional: [Decent Vehicle](https://steamcommunity.com/sharedfiles/filedetails/?id=1587455087) for actors driving cars
(police, taxi, ambulances).

## General
***
### **Short information**
This is an addon that will automatically spawn NPCs on the map at predetermined movement points. NPCs can walk around the map, perform random actions, attack or defend.

### **Performance**
Background work uses a shared scheduler with a per-tick budget. Spawning, visibility checks and unseen-actor recycling limit active population; actual performance depends on actor counts, the map and other addons.

### **Assignment**
This addon can rather be considered a base for development. There is basic functionality here, but if you are a developer, you can fairly easily extend the system to suit your conditions and for any gamemode.

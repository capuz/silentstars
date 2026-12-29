---
repo: "comcad/Voyage-Editor"
name: "Voyage-Editor"
description: "Voyage-Client v83 map, item, NPC and quest editor built in JavaScript, running in your browser"
readmeQualityOk: true
url: "https://github.com/comcad/Voyage-Editor"
homepage: "https://discord.gg/SCVxm6tB4g"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [96]
topics: ["javascript", "map-editor", "maplestory", "nodejs", "webclient", "maplestory-editor"]
stars: 5
forks: 8
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-14T04:30:28Z"
lastCommitAt: "2026-12-29T08:04:17Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 87
undervaluedScore: 68
maintainers: ["comcad", "LP773"]
openGraphImageUrl: "https://opengraph.githubassets.com/32b4ba72a52bb034322e0f2078a0edd8abfa00a1bca09c376f2222cc288ed8cf/comcad/Voyage-Editor"
---

# Voyage Editor: Version 83 Map, Item, NPC, and Mob Editor

**An open-source version 83 map, item, NPC and quest editor that runs in your browser.**
Pure JavaScript · Part of Voyage, with Voyage-Client and Voyage-Server

**Voyage Editor** is an open-source **version 83 map editor**, with editors for items, equips, NPCs and quests beside it. It opens in a web browser, draws maps with [Voyage-Client](https://github.com/comcad/Voyage-Client)'s own renderer, and publishes what you make into the shared assets folder's `customs` folder, where Voyage-Client and [Voyage-Server](https://github.com/comcad/Voyage-Server) read it. It works like a patch system: the assets stay as the extractor made them, and `customs` holds the files that stand in for theirs.

The repository contains the editor page, the small Node.js server that serves it and writes the `customs` folder, and a Dockerfile for running it.

## 🧭 The Voyage Projects

Voyage is made up of five projects that work together, all reading one assets folder made from your own game files:

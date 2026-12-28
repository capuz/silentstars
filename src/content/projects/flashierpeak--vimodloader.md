---
repo: "flashierpeak/VIModLoader"
name: "VIModLoader"
description: "Runs PC mods for GTA VI on PS5, as they are. Beta."
readmeQualityOk: true
url: "https://github.com/flashierpeak/VIModLoader"
language: "C++"
languages: ["C++", "C"]
languagePcts: [60, 39]
stars: 15
forks: 0
openIssues: 3
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-12-28T12:46:13Z"
lastCommitAt: "2026-12-28T14:32:15Z"
lastReleaseAt: "2026-12-28T14:32:33Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 70
undervaluedScore: 11
maintainers: ["flashierpeak"]
openGraphImageUrl: "https://opengraph.githubassets.com/de1ef1b700a6c9e2b2ffe309659668423d73e281fa30d7e334e9ee0ecc8a78b8/flashierpeak/VIModLoader"
fundingLinks: ["KO_FI:https://ko-fi.com/flashierpeak"]
---

**The goal of this project is to run every PC mod for GTA VI on PS5**, using the original `.asi` and `.dll` files, without rewriting or recompiling them. We are not there yet: this is a beta, and not all mods work. The ones we support today are [listed below](#supported-mods).

> **Warning**
>
> **This is a beta. Expect graphical issues, bugs and crashes.**
> - The game can close without warning. **Save first**, and keep a backup of your saves.
> - The console can shut down (kernel panic), mostly when you send the loader. It has started again normally every time so far, but you do this at your own risk.
> - Single player only. Do not go online with mods.

## What's new in beta 0.34

**Fixes «This version of the game is not supported»**, the error beta 0.33 gave on some consoles with firmware **14.40** and **14.42**, with game versions **01.002.001** and **01.003.001**. If you got it, update.

Also new: clearer **Turn on** / **Turn off** buttons on the mods page, and a notice when your mods are turned off.

## What you need

- A jailbroken PS5 with an ELF loader listening on port 9021.
- Your own copy of GTA VI, in one of these versions:

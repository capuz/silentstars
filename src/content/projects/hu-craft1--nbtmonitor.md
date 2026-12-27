---
repo: "hu-craft1/NBTmonitor"
name: "NBTmonitor"
description: "Live diagnostics for BMW diesels on the factory iDrive screen of the first-generation NBT: particulate filter (DPF), engine, turbo, injection, battery, gearbox and fault codes. No tablet, no OBD dongle. Used on an F10 B47. Not for NBT Evo. By HUCraft."
readmeQualityOk: true
url: "https://github.com/hu-craft1/NBTmonitor"
homepage: "https://www.tiktok.com/@hucraftro"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [67, 22]
stars: 21
forks: 1
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 3
createdAt: "2026-12-24T16:00:31Z"
lastCommitAt: "2026-12-27T10:39:23Z"
lastReleaseAt: "2026-12-26T11:17:21Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 38
maintainers: ["hu-craft1"]
openGraphImageUrl: "https://opengraph.githubassets.com/338e0c429d8b30863425011c72f64b658d06e4a238f3e0a3e7a2bc4c50744b05/hu-craft1/NBTmonitor"
discussionCount: 4
---

# NBTmonitor · HUCraft

**Live diagnostics for BMW diesels, right on the factory screen of the first-generation NBT (Next Big Thing).**
Not for NBT Evo, also not NBT Evo ID4.
No tablet and no OBD dongle left in the car: the pages live under **MENU → Vehicle information → NBTmonitor**.

TikTok: [@hucraftro](https://www.tiktok.com/@hucraftro)

## Download

The [Releases](https://github.com/hu-craft1/NBTmonitor/releases) page has, for each version:

- **NBTmonitor-Installer.exe**: the Windows installer, nothing to build;
- **Source code** as ZIP or tar.gz.

The `.exe` is not code-signed, so Windows may warn about it: **More info → Run anyway**.

## What it does

NBTmonitor adds diagnostic pages to the head unit. The values are read from the car's control units while a page is on
the screen. It writes no control unit settings and never starts a regeneration. The only thing it deletes is the engine's
fault codes, and only after you confirm. To read, it prepares a temporary list of values in the engine control unit and,
if every value is refused, briefly asks for the extended diagnostic session.

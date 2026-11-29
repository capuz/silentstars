---
repo: "ZusDev/METAMOD-CS2AntiWallHack"
name: "METAMOD-CS2AntiWallHack"
description: "CS2 AntiWallHack is Metamod plugin (server-side visibility filtering)"
readmeQualityOk: true
url: "https://github.com/ZusDev/METAMOD-CS2AntiWallHack"
homepage: "https://discord.gg/d5uvMmUpuE"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [78, 20]
topics: ["anticheat-plugin", "cs2plugins", "wallhack-prevention"]
stars: 22
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-08T15:28:13Z"
lastCommitAt: "2026-11-29T12:22:02Z"
lastReleaseAt: "2026-10-28T21:47:08Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 48
maintainers: ["ZusDev", "Staaar0"]
openGraphImageUrl: "https://opengraph.githubassets.com/f8edd56ddffc9c6549e01928343d9f4b80a6b55002f452ba43102448c95d75d6/ZusDev/METAMOD-CS2AntiWallHack"
---

# CS2 AntiWallHack

### A Counter-Strike 2 AntiWallHack metamod plugin.

**It does not detect cheats, issue bans or replace a complete anti-cheat system.**

This AC feature is taken from [CS2 AntiCheat Defense](https://github.com/ZusDev/CS2-Anticheat-Defense)

## Showcase

### A wallhack cannot render player data that has not been transmitted by the server.

AntiWallHack aims to reduce the enemy information available to wallhacks. When an enemy is completely hidden behind solid cover, the plugin can stop sending that enemy and their equipment to a player's game client. Once a visibility check finds a clear path, normal transmission is allowed again.

---

> **Note**
>
> Teammates, dead or spectator viewers, warmup, freeze time and ended rounds are not filtered. Bots can be enemy targets, but the plugin does not filter what bot viewers receive. Enemies outside the selected nearest group are left untouched.

## Requirements

## Features

- **Checks solid cover** using the game's line-tracing API.
- **Anticipates movement** to help reduce sudden appearances around corners.
- **Keeps recently visible enemies available briefly** to reduce flickering.

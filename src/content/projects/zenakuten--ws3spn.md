---
repo: "zenakuten/WS3SPN"
name: "WS3SPN"
description: "UT2004 mutator implementing the Team Arena Master and Freon game types"
readmeQualityOk: true
url: "https://github.com/zenakuten/WS3SPN"
language: "UnrealScript"
languages: ["UnrealScript"]
languagePcts: [100]
stars: 5
forks: 1
openIssues: 0
closedIssues: 4
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2024-03-09T22:17:56Z"
lastCommitAt: "2026-12-20T14:55:17Z"
lastReleaseAt: "2024-12-19T01:20:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 59
maintainers: ["zenakuten", "Calypto"]
openGraphImageUrl: "https://opengraph.githubassets.com/1051d6087e80933122887250031f8d96c5daff272c2abf7badf37b4c00fdc9d6/zenakuten/WS3SPN"
---

# WS3SPN
Wicked Sick 3SPN made to work with UTComp, originally based on [3SPNvSoL 3.18](https://github.com/zenakuten/3SPNvSoL) 

V36
- bump version to v36

V35
- see WSUTComp changes

V34
- see WSUTComp changes

V33
- Fix "Join" button not working for spectators before match start
- Auto set netspeed now defaults to 1000000 instead of 15000 (still default off)

V32
- see WSUTComp changes

V31
- see WSUTComp changes

V30
- limit elo and rank history to a configurable number of days, default 30
- retain existing elo and rank as a legacy bucket that expires after the configured window
- fix bots logging a class load warning on every respawn

V29
- see WSUTComp readme for changes

V28
- Support vehicles in TAM/Freon/ArenaMaster
- Reset vehicles back to their factory between rounds
- Allow third person view while driving a vehicle
- Fix extra number at the end of the warmup countdown
- Team balancer now equalizes player count first, score/Elo only picks who moves
- Count teams live when picking a join team, stale team size could stack players
- Run a forced balance ('teams') even when auto balance at match start is off
- Respect team balancing when a spectator rejoins the game

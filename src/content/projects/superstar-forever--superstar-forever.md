---
repo: "superstar-forever/superstar-forever"
name: "superstar-forever"
description: "Play SuperStar rhythm games fully offline"
readmeQualityOk: true
url: "https://github.com/superstar-forever/superstar-forever"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [48, 46]
topics: ["android", "gfriend", "kpop", "loona", "offline", "ohmygirl", "patches", "rhythm-game", "rust", "superstar"]
stars: 21
forks: 6
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 0
recentReleases: 0
createdAt: "2026-12-06T00:15:11Z"
lastCommitAt: "2026-12-20T14:54:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 23
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/c98edd40a89d4f2dbe735ed6b34a3457f76eeadce21dee7fa07ab23af0148fd4/superstar-forever/superstar-forever"
---

# SuperStar Forever

Play Dalcomsoft's SuperStar rhythm games fully offline, without the official servers, which have been shut down.
Supported so far:

| Game | Id | Version | Package | Songs |
|---|---|---|---|---|
| SUPERSTAR OH MY GIRL | `ssomg` | 3.22.4 | `com.dalcomsoft.ssom` | 173 |
| SUPERSTAR GFRIEND | `ssgf` | 2.12.4 | `com.dalcomsoft.ssg` | 116 |
| SUPERSTAR LOONA | `sslo` | 3.12.4 | `com.dalcomsoft.sslo` | 91 |
| SUPERSTAR WOOLLIM | `ssw` | 3.12.2 | `com.dalcomsoft.ssw` | 290 |

This means all songs with an offline progression system, no in-app purchases, no ads,
and all cosmetics unlocked right from the start.
As a side-effect, this also removes the leaderboard, in-game events,
and annoying elements like attendance or play limits (headphones).
All game data is bundled with the app and served by a small Rust server, so no internet is needed to play.
This repository only contains the tools, patches and server code.
The games themselves and any assets aren't included and need to be provided by the user.

---
repo: "janost/vcod"
name: "vcod"
description: "CoD 1, United Offensive, CoD 2 and CoD 4 multiplayer, rebuilt in Rust. Client, dedicated server and bots that speak each game's original wire protocol, held to retail by captures. Bring your own copy of the game. Your 2007 aim is not included."
readmeQualityOk: true
url: "https://github.com/janost/vcod"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["call-of-duty", "cod1", "dedicated-server", "game-engine", "game-preservation", "netcode", "reverse-engineering", "rust", "wgpu", "bots"]
stars: 30
forks: 4
openIssues: 3
closedIssues: 8
watchers: 2
contributors: 2
recentReleases: 2
createdAt: "2026-08-18T19:29:56Z"
lastCommitAt: "2026-12-29T05:24:24Z"
lastReleaseAt: "2026-11-18T19:24:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 42
maintainers: ["janost"]
openGraphImageUrl: "https://opengraph.githubassets.com/e008887734c7acf2313559a214db999218b4f9de0b7b937638ce8ff87e0cf45e/janost/vcod"
---

# vcod

Call of Duty multiplayer, rebuilt from scratch in Rust. A client and a
dedicated server that read your copy's game files and speak each game's
original wire protocol, against vcod's own server or the retail ones.
Nobody ever wrote those protocols down, so I dug them out of the binaries.

| Game | Patch | Protocol | Client | Server | Bots | Details |
|---|---|---|---|---|---|---|
| Call of Duty | 1.1, 1.5 | 1, 6 | Plays | Hosts | Yes | [cod1.md](https://github.com/janost/vcod/blob/HEAD/docs/features/cod1.md) |
| United Offensive | 1.51 | 22 | Plays, vehicles included | Hosts, vehicles included | Yes | [uo.md](https://github.com/janost/vcod/blob/HEAD/docs/features/uo.md) |
| Call of Duty 2 | 1.3 | 118 | Plays | Hosts | Yes | [cod2.md](https://github.com/janost/vcod/blob/HEAD/docs/features/cod2.md) |
| Call of Duty 4 | 1.7 | 6 | Plays on stock 1.7 servers and CoD4x ones without client authentication | Hosts | Yes | [cod4.md](https://github.com/janost/vcod/blob/HEAD/docs/features/cod4.md) |

---
repo: "SectorAlpha/AlphaGSM"
name: "AlphaGSM"
description: "Game Server Manager by Sector Alpha."
readmeQualityOk: true
url: "https://github.com/SectorAlpha/AlphaGSM"
homepage: "https://sector-alpha.net"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["dedicated-gameservers", "dedicated-server", "docker", "game", "game-server", "games", "gameserver", "gameserver-api", "gameserver-management", "gameserver-tool"]
stars: 15
forks: 3
openIssues: 8
closedIssues: 2
watchers: 3
contributors: 5
recentReleases: 0
createdAt: "2016-04-13T14:12:07Z"
lastCommitAt: "2026-12-23T10:42:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 69
undervaluedScore: 35
maintainers: ["cosmosquark"]
openGraphImageUrl: "https://opengraph.githubassets.com/ef8a85097b452518026a8cbcd9d3534302296fd4399362a583c919b64bb2ec56/SectorAlpha/AlphaGSM"
discussionCount: 2
---

# AlphaGSM

AlphaGSM helps you run game servers.

You do not need to be deeply technical to use it. If you can copy and paste commands into a terminal, that is enough for most single-server setups.

AlphaGSM can:

- download server files
- set a server up
- start it
- stop it
- update it
- back it up

The everyday flow is always the same:

| Step | What you type | What happens |
| --- | --- | --- |
| Create | `./alphagsm mymc create minecraft.vanilla` | AlphaGSM remembers this server |
| Setup | `./alphagsm mymc setup` | Files are downloaded and configured |
| Launch | `./alphagsm mymc start` | The dedicated server starts |
| Verify | `./alphagsm mymc status` | You can see that it is running |

Then `stop`, `backup`, or `update` as needed. Pick a game from
[the server guides](https://github.com/SectorAlpha/AlphaGSM/blob/HEAD/docs/README.md) if you want the exact module name.

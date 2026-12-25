---
repo: "x01Jin/discord-games-launcher"
name: "discord-games-launcher"
description: "Windows app that shows a game as playing on Discord without owning it, and finishes Discord quests via a dummy executable or the local Discord client."
readmeQualityOk: true
url: "https://github.com/x01Jin/discord-games-launcher"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [74, 25]
topics: ["discord-api", "discord", "discord-quest-automation", "discord-quests", "python", "pywebview", "react", "windows"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-02-02T22:27:11Z"
lastCommitAt: "2026-12-25T03:52:59Z"
lastReleaseAt: "2026-11-01T18:44:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 59
undervaluedScore: 50
maintainers: ["x01Jin"]
openGraphImageUrl: "https://opengraph.githubassets.com/178ba48aafc98bb5d3d5c0cfe369ca93286fa773e5a796d0809d8b7784241b5b/x01Jin/discord-games-launcher"
---

# Discord Games Launcher

A Windows app that shows a game as playing on Discord without owning it, and finishes Discord quests either by running a tiny game simulator window or by talking to your running Discord app.

## Screenshots

| [](docs/images/quests.png) | [](docs/images/catalogue.png) |
| --- | --- |
| [](docs/images/library.png) | [](docs/images/settings.png) |

## How it works

Discord scans your running Windows processes every 15 seconds and matches `.exe` paths against its game list. When you run a game from your Library (or run a quest in **Game simulator** mode), the app copies a tiny blank template window to the exact path and filename Discord expects and launches it. Discord then shows `Playing <game>` for as long as that window stays open.

Quests support two modes that you can switch anytime in **Settings -> Quest runs**:

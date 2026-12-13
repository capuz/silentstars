---
repo: "Klarp/Accela"
name: "Accela"
description: "Accela is your anime Discord bot with a focus on looking clean and simple."
readmeQualityOk: true
url: "https://github.com/Klarp/Accela"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2020-07-19T06:22:53Z"
lastCommitAt: "2026-12-13T19:17:46Z"
lastReleaseAt: "2020-09-11T01:14:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 72
undervaluedScore: 43
maintainers: ["Klarp"]
openGraphImageUrl: "https://opengraph.githubassets.com/112332819a64ed76ac795d513dffbb64a97238f6813fba58528f038a14caf480/Klarp/Accela"
---

---

## 📝 Table of Contents
+ [About](#about)
+ [How it works](#working)
+ [Usage](#usage)
+ [Getting Started](#getting_started)
+ [Deploying your own bot](#deployment)
+ [Built Using](#built_using)
+ [Authors](#authors)
+ [Acknowledgments](#acknowledgement)

## About <a name = "about"></a>
Accela is a Discord bot for searching AniList. Use slash commands to find
anime and manga, then browse the results in Discord.

Currently in development.

## How it works <a name = "working"></a>

Accela fetches interactions made by the Discord slash commands through the AniList API. Requests are displayed in embeds with a page system allowing multiple results.

Accela is currently under development in Node.JS V24.19.0

## Usage <a name = "usage"></a>

To use Accela, use one of the slash commands such as:
```
/anime [Anime]
```
> All commands in Accela are slash commands and no chat commands are included. Several commands have optional or mandatory parameters that can be used to refine the search.

Accela will then display an embed with all information made in the request it found on the anime with 4 additional choices in a selectable menu.

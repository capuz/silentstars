---
repo: "studie-tech/TheNinjaRPG"
name: "TheNinjaRPG"
description: "Source code for TheNinja-RPG Core 4"
readmeQualityOk: true
url: "https://github.com/studie-tech/TheNinjaRPG"
homepage: "https://www.theninja-rpg.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["ai", "game", "t3"]
stars: 107
forks: 37
openIssues: 9
closedIssues: 1008
watchers: 7
contributors: 25
recentReleases: 0
createdAt: "2023-02-14T09:19:25Z"
lastCommitAt: "2026-12-29T09:35:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 51
maintainers: ["MathiasGruber", "Kebeetz", "Phrosfire"]
openGraphImageUrl: "https://opengraph.githubassets.com/048745cfdbb4366e7af084928d2ed736712868fcc58d69fe9825a5e308b46377/studie-tech/TheNinjaRPG"
discussionCount: 0
---

# :tada: TheNinja-RPG - Core 4 :tada:

This is the official source code for the game [www.TheNinja-RPG.com](https://www.theninja-rpg.com).

The [promotion-site reference](https://github.com/studie-tech/TheNinjaRPG/blob/HEAD/docs/PromotionSites.md) lists our game pages, voting
topsites and screenshot sources, with guidance for keeping external listings current
when the UI/UX changes.

# :computer: Setting up locally

The codebase relies on a variety of external services for e.g. auth, websockets, database, etc. Some of these are next to impossible to replicate locally, but provide free (or very cheap) tiers. To get up and running, it is therefore required to sign up for free accounts on the following services:

- https://clerk.com/ - for auth (required)
- https://uploadthing.com/ - for file uploads (optional)
- https://replicate.com/ - for AI inference (optional)

To get started, copy `app/.env.example` to `app/.env` and fill in all variables related to services (`*CLERK*`, `REPLICATE*`, `UPLOADTHING*`).

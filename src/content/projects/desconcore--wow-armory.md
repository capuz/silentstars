---
repo: "DesconCore/WoW-Armory"
name: "WoW-Armory"
description: "Web armory for World of Warcraft 3.3.5a (Wrath of the Lich King), made for AzerothCore servers."
readmeQualityOk: true
url: "https://github.com/DesconCore/WoW-Armory"
language: "PHP"
languages: ["PHP"]
languagePcts: [57]
topics: ["armory", "azerothcore", "mysql", "php", "private-server", "world-of-warcraft", "wotlk", "wow"]
stars: 23
forks: 23
openIssues: 0
closedIssues: 8
watchers: 8
contributors: 2
recentReleases: 0
createdAt: "2017-09-16T17:58:00Z"
lastCommitAt: "2026-12-28T14:40:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 100
undervaluedScore: 71
maintainers: ["grimgravy"]
openGraphImageUrl: "https://opengraph.githubassets.com/f7dd1fff6ab65e3e95cc5b89345f41b2ebc8c0edc52ee3abb8ce37cc40a09adf/DesconCore/WoW-Armory"
---

# WoW-Armory

Web armory for World of Warcraft 3.3.5a (Wrath of the Lich King),
made for AzerothCore servers: character sheets, talents, achievements,
reputation, guilds, arena teams and ladders, items and search.

> **Status:** this project was last updated in 2019 and is being brought
> back step by step. Step 1 made it run on current PHP (7.4 / 8.x)
> again. Step 2 checked the queries against today's AzerothCore
> database schema and ran the site against a test database: search,
> guilds, arena teams/ladders, items, talents, achievements and the
> site login (now SRP6, like AzerothCore accounts) work. Step 3 made
> the character sheet work on a stock AzerothCore: the sheet is
> built from the standard `characters`, `character_stats` (saved by
> the core on logout — see `PlayerSave.Stats.*` in
> `worldserver.conf`) and `character_skills` tables, with no patched
> core needed.

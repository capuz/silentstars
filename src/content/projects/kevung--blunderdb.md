---
repo: "kevung/blunderDB"
name: "blunderDB"
description: "Backgammon blunder analysis: import your matches, search positions by structure and mistake, measure your play, study with spaced repetition — with an embedded evaluator"
readmeQualityOk: true
url: "https://github.com/kevung/blunderDB"
homepage: "https://kevung.github.io/blunderDB/"
language: "Go"
languages: ["Go", "JavaScript"]
languagePcts: [61, 23]
topics: ["backgammon", "blunder", "database", "gnubg", "go", "spaced-repetition", "svelte", "wails", "backgammon-analysis", "extreme-gammon"]
stars: 6
forks: 1
openIssues: 11
closedIssues: 787
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2024-04-20T20:48:51Z"
lastCommitAt: "2026-12-03T02:56:52Z"
lastReleaseAt: "2025-01-15T11:18:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "community_hub"]
healthScore: 99
undervaluedScore: 82
maintainers: ["kevung", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8995324f83d359d3ff59672ced9db954f66897d392971fcb8ded7685bc8e427a/kevung/blunderDB"
discussionCount: 34
---

# blunderDB

A backgammon blunder analysis tool. Import your matches from eXtreme Gammon, GnuBG and BGBlitz, store every position once, search them by structure and by mistake, measure your play, and study the positions you keep getting wrong — with an evaluator built in.

Documentation, in nine languages: <https://kevung.github.io/blunderDB/>

## Features

**A library of positions**

- **Import matches** from eXtreme Gammon (`.xg`, `.xgp`), GnuBG (`.sgf`), BGBlitz (`.bgf`) and Jellyfish (`.mat`), by file, by folder or by drag-and-drop. Positions are deduplicated across imports; imported analyses, comments, luck and XG flags travel with them.
- **Search** by checker structure (including an *except* structure), pip count, score, cube, dice, equity and error thresholds, contact/no-contact, comments, flags, player, match or tournament. Every filter has a command-line token, and filter sets can be saved as a library.
- **Collections and tournaments** to organise positions and matches; match navigation with the played move highlighted.
- **Export** a match to Jellyfish/GnuBG `.mat` to replay it in another program; export positions, or selected parts of a database.

---
repo: "markbgsage/bgsage"
name: "bgsage"
description: "The Backgammon Sage backgammon bot engine library"
readmeQualityOk: true
url: "https://github.com/markbgsage/bgsage"
language: "Python"
languages: ["Python", "C++"]
languagePcts: [63, 36]
stars: 18
forks: 11
openIssues: 6
closedIssues: 1
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2026-02-17T05:53:45Z"
lastCommitAt: "2026-12-12T18:44:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 70
undervaluedScore: 46
maintainers: ["markbgsage"]
openGraphImageUrl: "https://opengraph.githubassets.com/a808bd9f659fb934173156550ec31c3d63980ac936da6c9caa1111e047b68ad6/markbgsage/bgsage"
---

# The Open Sage Backgammon Bot Engine Library

Open Sage is a "backgammon bot engine" - that is, a library that you can ask questions like "what's the best
move in this situation, with all the analytics to back it up", or "is this a double, and if so, is it a take or a pass 
(including analytics)?".

## What it Contains

Complete, seeded game and match simulation is available through
`from bgsage import simulate_game, simulate_match, GameConfig`. It records
positions, dice, cube actions and scores for custom research. See
[SIMULATION.md](https://github.com/markbgsage/bgsage/blob/HEAD/SIMULATION.md) for examples, policy customization and rules.

Run Sage against Sage at independently chosen evaluation levels with
`python -m bgsage.h2h --a 1P --b 2P --games 100`. The runner reports
raw and dice-luck-adjusted points per game and standard errors on the same
games. See [H2H_LUCK_ADJUST.md](https://github.com/markbgsage/bgsage/blob/HEAD/H2H_LUCK_ADJUST.md#run-sage-vs-sage) for setup
and report details.

An independently installed GNU Backgammon CLI can play either side. Add, for
example, `--bot-b gnubg --b 2P` to select GNUbg's native 1-ply search.

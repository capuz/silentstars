---
repo: "GregoryCannon/StackRabbit"
name: "StackRabbit"
description: "An AI for playing NES Tetris at a high level. Based primarily on search & heuristic, with high quality board evaluation through value iteration."
readmeQualityOk: true
url: "https://github.com/GregoryCannon/StackRabbit"
language: "C++"
languages: ["C++"]
languagePcts: [98]
stars: 470
forks: 52
openIssues: 24
closedIssues: 10
watchers: 8
contributors: 7
recentReleases: 0
createdAt: "2021-07-05T20:43:41Z"
lastCommitAt: "2026-12-27T18:27:18Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 80
undervaluedScore: 31
maintainers: ["GregoryCannon"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d02d5fcadc6605590fc6b8f244c936b63a4519550aade19c44f78529bdb43e0/GregoryCannon/StackRabbit"
---

# StackRabbit

An AI that plays NES Tetris at a super-human level. Can play live games in an emulator or on console, and can also be used for analyzing human gameplay or individual board positions.

### Theory

At it's core, StackRabbit is based on traditional search & heuristic methods, but it achieves high-quality board evaluation through high-depth playouts. (For example, 3000 playouts at depth 10, for each of 8 promising moves.)

Unlike other games like chess, the "opponent" (the game's piece selector) doesn't make its selections adversarially (much as players may feel otherwise). That means that many optimizations like alpha-beta pruning don't apply here. Since any possible upcoming sequence is equally likely (aside from quirks of the NES RNG), we instead take a large sample of possible sequences, and test how well each position turns out when playing out those sequences.

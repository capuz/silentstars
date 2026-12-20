---
repo: "rtts/ialauncher"
name: "ialauncher"
description: "Play all of the Internet Archive’s MS-DOS games offline!"
readmeQualityOk: true
url: "https://github.com/rtts/ialauncher"
homepage: "http://ialauncher.created.today/"
language: "Python"
languages: ["Python", "Assembly"]
languagePcts: [60, 26]
stars: 103
forks: 8
openIssues: 3
closedIssues: 16
watchers: 6
contributors: 1
recentReleases: 0
createdAt: "2018-12-24T21:18:12Z"
lastCommitAt: "2026-12-20T14:53:02Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "legacy_hero"]
healthScore: 86
undervaluedScore: 47
maintainers: ["JaapJoris"]
openGraphImageUrl: "https://opengraph.githubassets.com/f79652d372311a8652f12090397dc3ef12183d7fa74bae84fea2ec5e487fa7a5/rtts/ialauncher"
---

IA Launcher
===========

**A DOSBox frontend for the [Internet Archive MS-DOS games
collection](https://archive.org/details/softwarelibrary_msdos_games)**

IA Launcher is a graphical games launcher for all those gorgeous
MS-DOS games from yestermillenium. It uses the Internet Archive to
download games on-the-fly and DOSBox to play them offline. Visit the
[IA Launcher website](https://ialauncher.created.today/index.htm) for
a list of all the included games.

Features
--------

- Batteries included! Thousands of games playable out-of-the-box.
- Graphical user interface for quickly browsing through title screens.
- Seamlessly downloads games from a curated library of game URLs.
- Custom startup logic for all included games.
- Saves state such as savegames and settings for each game.

Installation
------------

### GNU/Linux

First, install the following dependencies.

- [Python](https://www.python.org/) version 3.12 or higher.
- [Pygame CE](https://pyga.me/) version 2.5.8 or higher.
- [DOSBox Staging](https://www.dosbox-staging.org/) version 0.83.0 or higher.

Then, clone this repository and run:

    python3 -m ialauncher

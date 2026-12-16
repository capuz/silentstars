---
repo: "dmthepm/steer"
name: "steer"
description: "Mobile decision deck for AI agents — stdlib Python + SQLite PWA"
readmeQualityOk: true
url: "https://github.com/dmthepm/steer"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [55, 42]
stars: 8
forks: 0
openIssues: 1
closedIssues: 6
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-06T17:36:34Z"
lastCommitAt: "2026-12-16T16:23:11Z"
lastReleaseAt: "2026-12-10T18:53:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 57
maintainers: ["dmthepm"]
openGraphImageUrl: "https://opengraph.githubassets.com/80a1a2ccc4ee4b79b063786750cf618d85b1d2cf67f391d91e8bc414bc8636c6/dmthepm/steer"
---

# Steer

Steer is a self-hosted mobile PWA, with an optional Herdr Desktop Mission Control, for steering AI agents from your phone in five-second taps.

Zero build step · Python stdlib + SQLite WAL · Offline PWA · MIT

## Try the Demo

You need Git and Python 3.11 or newer, on Linux or macOS; the demo needs nothing else. Live delivery to real agents also needs [Herdr](https://github.com/herdrdev/herdr-core) (`hc`), covered in [How It Works](#how-it-works).

### On a Mac

You can try the full loop on your MacBook today: the deck, phone pushes, and replies that reach your local agents. Before Steer hands a reply to an agent, and again just before the send, it checks that Herdr reports a live terminal running an allowed agent, that the foreground Herdr reports is not a shell, and that the foreground process runs as your user with the same start time at each check, read through the macOS kernel (`libproc`) just as from `/proc` on Linux. None of these checks depends on where an agent's installer puts its files. `steer init --service` writes LaunchAgents for `launchd`.

---
repo: "PhilipArmstead/FM-24-Match-Harness"
name: "FM-24-Match-Harness"
description: "A headless runner of the in-game match engine with customisable inputs"
readmeQualityOk: true
url: "https://github.com/PhilipArmstead/FM-24-Match-Harness"
language: "C"
languages: ["C"]
languagePcts: [97]
stars: 8
forks: 2
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-11T22:53:56Z"
lastCommitAt: "2026-12-17T22:47:07Z"
lastReleaseAt: "2026-11-13T23:01:22Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 68
undervaluedScore: 48
maintainers: ["PhilipArmstead"]
openGraphImageUrl: "https://opengraph.githubassets.com/22950dfd6c892ab7fd9d3aa543e589420fa7777e294c0361e79cec01e78365ee/PhilipArmstead/FM-24-Match-Harness"
---

FM24 match-engine harness
===

Run Football Manager 24's own match engine headlessly inside the running
game. Export a fixture, edit it, and simulate it across many random seeds
to compare tactics, players and match conditions.

The app includes a Windows UI and a command-line interface. Results are
saved as CSV files, with optional detailed player and team statistics.
Written in C17.

> NOTE: a macOS fork of this [has been created here](https://github.com/graemerycyk/FM-24-Match-Harness/releases/latest).

## Features

- Export the human manager's next fixture as editable JSON or binary data.
- Inspect squads, stored tactics, player condition and venue details.
- Maximise selected players' morale, condition and sharpness, and clear
  their fatigue.
- Replace players or teams and edit pitch, stadium and attendance values.
- Run a single seed, a range or repeated seeds, with parallel simulation.
- Automate experiments through the CLI and annotated fixture JSON.

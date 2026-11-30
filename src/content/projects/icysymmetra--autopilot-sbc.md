---
repo: "icysymmetra/AutoPilot-SBC"
name: "AutoPilot-SBC"
description: "Browser extension for the EA SPORTS FC Ultimate Team Web App with single solve, multi solve, set solve, and sequence solver flows."
readmeQualityOk: true
url: "https://github.com/icysymmetra/AutoPilot-SBC"
homepage: "https://autopilotsbc.vercel.app/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [86]
topics: ["automation", "chrome-extension", "ea-fc", "javascript", "sbc", "ultimate-team"]
stars: 32
forks: 10
openIssues: 6
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 6
createdAt: "2026-03-19T15:48:31Z"
lastCommitAt: "2026-11-30T19:30:31Z"
lastReleaseAt: "2026-11-30T19:30:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 67
undervaluedScore: 33
maintainers: ["icysymmetra"]
openGraphImageUrl: "https://opengraph.githubassets.com/606a4d64c68b34a55f6e6e9917a7b638ad964f7fc290302869034bce09193042/icysymmetra/AutoPilot-SBC"
---

# AutopilotSBC

[AutopilotSBC](https://autopilotsbc.vercel.app/) is a browser extension for the EA SPORTS FC Ultimate Team Web App.

It started as a way to make SBC solving faster, less repetitive, and a lot more controllable.

Instead of rebuilding squads over and over by hand, the extension adds its own controls directly into the Web App so you can solve a single challenge, repeat a challenge multiple times, solve a full set, or run a saved multi-step sequence.

This repository is the extension itself.

## What It Does

[AutopilotSBC](https://autopilotsbc.vercel.app/) has a few different solver flows depending on what you are trying to do:

- `Solve Squad` for a normal one-off challenge
- `Multi` for repeating the same SBC several times
- `Solve Entire Set` for working through an SBC group
- `Sequence Solver` for saved multi-SBC runs with ordered steps and loops

On top of that, it gives you real control over the player pool the solver is allowed to use. That includes things like rating limits, storage-only solving, tradable filtering, special-card handling, and local exclusions when you want one solve to behave differently from your defaults.

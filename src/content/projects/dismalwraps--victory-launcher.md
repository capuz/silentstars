---
repo: "DismalWraps/VIctory-Launcher"
name: "VIctory-Launcher"
description: "Launcher for VIctory (among others) and its forks: download, build, prepare, start, and measure what each fork runs at on your PC."
readmeQualityOk: true
url: "https://github.com/DismalWraps/VIctory-Launcher"
language: "PowerShell"
languages: ["PowerShell"]
languagePcts: [99]
stars: 50
forks: 6
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-28T14:57:29Z"
lastCommitAt: "2026-12-07T10:34:44Z"
lastReleaseAt: "2026-12-07T10:22:53Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 20
maintainers: ["DismalWraps"]
openGraphImageUrl: "https://opengraph.githubassets.com/3d16e026aca4f883a4d27af5a075778e0f3692afa7e9ebb0825d627cc363fca2/DismalWraps/VIctory-Launcher"
---

# VIctory Launcher

A window to download, build, prepare and start [VIctory](https://github.com/Marvisak/VIctory) and its forks on Windows, and to see what each of them really runs at on your PC.

*Deutsch: [README.de.md](https://github.com/DismalWraps/VIctory-Launcher/blob/HEAD/README.de.md)*

It needs nothing installed to run: it is a script for the Windows PowerShell that every Windows has, with a small program around it. No game files are included or downloaded. You need your own copy of the game.

## What it does

**First steps**: a page that leads you from an empty launcher to the running game: choose the game, install the tools to build with, choose a fork, check the PC, prepare, start. Each step shows whether it is done and has a button to where it is done. The launcher opens on it as long as the game or a fork is missing.

**Play**: pick your copy's executable and a fork, choose profile, picture, light and save, and start. The line that will be run is shown at the bottom, so nothing happens behind your back. (Around it the launcher only goes to the fork's folder first and passes the runtime's exit code on afterwards.)

---
repo: "happy-dwarf-team/anvil"
name: "anvil"
description: "Anvil: plugin loader for Europa Universalis IV (proxy version.dll, no changes to eu4.exe)"
readmeQualityOk: true
url: "https://github.com/happy-dwarf-team/anvil"
homepage: "https://anvil.happydwarf.dev/"
language: "C++"
languages: ["C++"]
languagePcts: [84]
topics: ["cpp", "dll-proxy", "eu4", "europa-universalis-iv", "modding", "paradox-interactive", "plugin-loader", "windows", "rust"]
stars: 5
forks: 1
openIssues: 9
closedIssues: 141
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-14T23:37:54Z"
lastCommitAt: "2026-12-03T02:52:42Z"
lastReleaseAt: "2026-10-26T20:48:32Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 70
maintainers: ["s-tyda"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1419958150/d7db768c-decb-4398-9168-9b26ed1d4485"
---

# Anvil

**Plugins for Europa Universalis IV, without touching `eu4.exe`.** Anvil is a `version.dll` that
sits next to the game and loads plugins that make EU4 faster, add features or help modders. Steam
updates and "Verify integrity of game files" keep working, and without `version.dll` the game
starts vanilla.

**Install guide, plugin catalog and docs: [anvil.happydwarf.dev](https://anvil.happydwarf.dev).**

## What you get

- **Anvil Manager** installs Anvil and plugins, turns them on and off, times game starts and
  copies a ready-made problem report.
- **An in-game panel** (`Ctrl+Shift+F12`, or the Anvil badge in the main menu) with each plugin's
  switches and settings, the log, crash reports and a restart button.
- **Safe defaults:** a plugin that comes with a mod loads only after you approve its files, and in
  ironman and multiplayer plugins that change the game stay off unless you allow them. With
  **Approve from the team's list** on (off by default), the Manager and the game get the team's
  list from GitHub when they start and approve the listed versions for you; GitHub learns nothing
  about your plugins.

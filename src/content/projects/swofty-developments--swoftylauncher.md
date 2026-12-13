---
repo: "Swofty-Developments/SwoftyLauncher"
name: "SwoftyLauncher"
description: "Mod mixin, manager and launcher for F1 25 & Overcooked 2"
readmeQualityOk: true
url: "https://github.com/Swofty-Developments/SwoftyLauncher"
homepage: "http://launcher.swofty.net/"
language: "Rust"
languages: ["Rust", "C++"]
languagePcts: [45, 40]
topics: ["f1", "modding"]
stars: 43
forks: 38
openIssues: 1
closedIssues: 28
watchers: 0
contributors: 25
recentReleases: 10
createdAt: "2026-10-17T01:09:23Z"
lastCommitAt: "2026-12-13T17:48:09Z"
lastReleaseAt: "2026-10-18T12:34:36Z"
status: "newborn"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 99
undervaluedScore: 56
maintainers: ["Swofty-Developments", "vogtmarcel07-cloud", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/a5415207c2e98e3c5d090f3ba43435e811d2f0ddaa75da253d20ffb89cfa8f42/Swofty-Developments/SwoftyLauncher"
---

# Swofty Launcher

A launcher and mod loader that brings mod support to F1 25 and Overcooked 2 on Windows and Linux. In F1 25, addons change the game's data and engine, mods and community tracks drop onto the Mods page, and profiles keep separate setups.

## Features

- **Addons:** Anything with a `swofty.json`, installed on the Addons page. Data addons change the game database, text, `.erp` archives, menus and files through operations, applied at build time or while the game boots through the Asset API. Code addons use the Advanced Mod Mixin System to edit the F1 25 engine directly, from new menus and settings to bigger grids, or add pages to the launcher.
- **Mods:** Content with no code, as the Simplified Suite loads it: `.serps` packages, `.erp` archives and other game files in a zip, 7z, RAR or folder, and community tracks such as Sepang and Okayama. Drop them on the launcher's Mods page, which comes from Team Simplified's Simplified for Swofty addon.
- **DB Editor:** Change drivers, teams, line-ups, tracks, the calendar, weather, points and any other value in the game database from the launcher.

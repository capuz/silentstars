---
repo: "DaKiLloTh/mead"
name: "mead"
description: "mead: a native Homebrew GUI for macOS. Manage formulae, casks, updates, services and security, with a menu bar app. Free and open source."
readmeQualityOk: true
url: "https://github.com/DaKiLloTh/mead"
homepage: "https://getmead.app"
language: "TypeScript"
languages: ["TypeScript", "Go"]
languagePcts: [51, 47]
topics: ["brew", "go", "homebrew", "homebrew-cask", "homebrew-gui", "mac-app", "macos", "menubar-app", "package-manager", "preact"]
stars: 8
forks: 0
openIssues: 18
closedIssues: 184
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-08-22T00:22:52Z"
lastCommitAt: "2026-12-28T13:34:09Z"
lastReleaseAt: "2026-08-28T20:58:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 98
undervaluedScore: 53
maintainers: ["DaKiLloTh", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/876f00dd9ec2691c55639f0f738c07e9870f89d1519e802160e5478c0d1cd92c/DaKiLloTh/mead"
---

# mead

A native Homebrew GUI for macOS, built with Go + [Wails](https://wails.io) + Preact.

[getmead.app](https://getmead.app)

## Features

- **Dashboard**: what can be upgraded, with a button for each package or all of them, package search, a health summary (vulnerable/deprecated/disabled/pinned packages and failed services) and recent activity
- **Installed**: browse formulae + casks, filter by type/outdated/favorites, bulk multi-select actions, per-row pin (formulae and casks)/upgrade/uninstall, and the other versions Homebrew keeps of a package, such as `node@22`, and installing an older version of a formula, such as `jq@1.7` (`brew version-install`, built from source; mead fetches Homebrew's formula history, about 1 GB, for it and removes it again afterwards)
- **Deprecated and disabled packages**: package details show Homebrew's reason in plain words (in every language mead speaks), the day it was deprecated, the day it is or will be disabled and the replacement it names. Installed and Updates rows carry a one-line notice, and the Dashboard's Deprecated and Disabled counts open the filtered list.

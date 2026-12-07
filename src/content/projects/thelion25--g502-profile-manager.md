---
repo: "TheLioN25/g502-profile-manager"
name: "g502-profile-manager"
description: "Unofficial Logitech G HUB alternative for G502 mice on Linux: DPI, buttons, macros, RGB and per-game profiles (GTK4)."
readmeQualityOk: true
url: "https://github.com/TheLioN25/g502-profile-manager"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["arch-linux", "g502", "gtk4", "libadwaita", "libratbag", "linux-gaming", "logitech", "profile-switcher", "g502-hero", "g502x"]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-09-12T16:29:16Z"
lastCommitAt: "2026-12-07T14:02:59Z"
lastReleaseAt: "2026-12-06T16:16:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 48
maintainers: ["TheLioN25"]
openGraphImageUrl: "https://opengraph.githubassets.com/494ad1a7dda3b6426d6397776af6f75ffe2eb406fb27e583d3092cfb59af0dc4/TheLioN25/g502-profile-manager"
---

# Logitech G502 Family Profile Manager (Linux)

> **Looking for Logitech G HUB on Linux?** Logitech doesn't make G HUB for Linux. This is an unofficial, open-source alternative for the G502 family. Only the G502 HERO has been tested on real hardware; support for the other models relies on `libratbag`'s device specifications.

A profile manager for Logitech G502 mice on Linux that switches the mouse configuration on its own when you open a game.

You set up buttons, macros, DPI levels and LIGHTSYNC RGB lighting in a graphical editor, and the app writes them to the mouse through [`ratbagctl`](https://github.com/libratbag/libratbag) (`libratbag`). When a game or application starts, the app applies the profile you made for it.

## How do I install Logitech's software on Linux?

The official software doesn't run on Linux. To set up this alternative instead:

1. Install the [dependencies](#system-requirements) (the Arch package installs them for you), then check that `ratbagctl list` shows your mouse.
2. [Install the application](#installation).

*This project is not affiliated with or endorsed by Logitech. Logitech and G HUB are trademarks of Logitech.*

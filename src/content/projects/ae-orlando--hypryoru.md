---
repo: "ae-orlando/HyprYoru"
name: "HyprYoru"
description: "A feature rich Hyprland rice for arch linux with aesthetics that is easy to reconfigure and tweak to your liking. It has dynamic theming (following wallpaper colors) and a beautify UI and a terminal that follows the theme of the system."
readmeQualityOk: true
url: "https://github.com/ae-orlando/HyprYoru"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [53, 34]
topics: ["archlinux", "desktop-environment", "hyprland", "hyprland-config", "linux", "lua", "lua-programming", "opensource", "tiling-window-manager"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-10-09T22:08:44Z"
lastCommitAt: "2026-12-22T12:51:19Z"
lastReleaseAt: "2026-11-23T23:54:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 54
maintainers: ["ae-orlando"]
openGraphImageUrl: "https://opengraph.githubassets.com/3f75f80bbd1fd434ab154636a359147665efd4ec4aec4150890117490e4d1f09/ae-orlando/HyprYoru"
---

# HyprYoru

Arch Linux + Hyprland (Lua) desktop configuration with a matugen-driven palette and a guided installer. GDM is optional ([ae-orlando/HyprYoru](https://github.com/ae-orlando/HyprYoru/tree/main)).

## Overview

HyprYoru holds the desktop config (Hyprland, Waybar, Rofi, SwayNC, Kitty, btop, GTK/Qt, Waypaper, Zsh, Fastfetch) plus `install.sh` for an existing Arch installation. Matugen is the palette hub: one wallpaper run regenerates all app themes.

## Screenshots

## Prerequisites

- An installed Arch Linux system and a normal user account; do not install as root.
- `sudo` and `pacman` for system installation; `flock` from `util-linux` for the install lock.
- Network access for packages, shell frameworks, or an approved UI download. `--link-only --ui plain` needs no downloads.
- Verified versions on source: Hyprland `0.56.2`, matugen `4.2.0`, Waybar `v0.16.0`.

## Installation

Clone HyprYoru, then run `install.sh` from the repo root:

```bash
git clone https://github.com/ae-orlando/HyprYoru.git ~/Dev/dotfiles
cd ~/Dev/dotfiles
./install.sh --dry-run
./install.sh
```

Common variants:

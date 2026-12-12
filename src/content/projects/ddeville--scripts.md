---
repo: "ddeville/scripts"
name: "scripts"
description: "A bunch of configs, tools and install scripts I use on every machine I set up."
readmeQualityOk: true
url: "https://github.com/ddeville/scripts"
homepage: "https://ddeville.me"
language: "Go"
languages: ["Go", "QML"]
languagePcts: [39, 32]
topics: ["scripts", "setup", "dotfiles", "config"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2014-09-08T16:04:12Z"
lastCommitAt: "2026-12-12T18:59:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 86
undervaluedScore: 72
maintainers: ["ddeville"]
openGraphImageUrl: "https://opengraph.githubassets.com/de973b982543ac21dfb4e49854a7c1060a35e0f16f416ae6521c7b18ce90a1f0/ddeville/scripts"
---

# Scripts

A bunch of configs, tools and install scripts I use on every machine I set up. This repo is named `scripts` mostly for historical reasons.

## Installation

### Arch Linux

Follow the instructions in `install/arch/setup.txt` to kick off the installation from the ISO and run `make -C install`.

### MacOS

Give Terminal Full Disk Access and run the `install/macos/install.sh` script.

## Post-installation

- On MacOS, use Ghostty as the default terminal and give it Full Disk Access and Developer Tools support by going to "System Settings" > "Privacy & Security" > "Full Disk Access" / "Developer Tools". The installer associates Unix executables with Ghostty.
- On Arch Linux, adjust displays in `config/linux/.config/hypr/hyprland.lua` and workspace assignments in `config/linux/.config/hypr/workspaces.lua`.
- Check health of a few Neovim plugins and make sure that the appropriate packages are installed with `nvim +checkhealth`.

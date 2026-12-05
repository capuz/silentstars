---
repo: "CRAG666/dotfiles"
name: "dotfiles"
description: "Dotfiles Based on the catppuccin colors. Its Fancy"
readmeQualityOk: true
url: "https://github.com/CRAG666/dotfiles"
language: "Lua"
languages: ["Lua", "Python"]
languagePcts: [42, 30]
topics: ["arch-linux", "archlinux", "beautify", "fancy", "lua", "mpv", "neovim", "newm", "python", "wayland"]
stars: 47
forks: 4
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2023-04-08T21:58:33Z"
lastCommitAt: "2026-12-05T19:41:25Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 43
maintainers: ["CRAG666"]
openGraphImageUrl: "https://opengraph.githubassets.com/07a6535334d52d269b6157fae71bc16dc811d646d93b6ff55e6ca1d54bd92895/CRAG666/dotfiles"
---

# Env Dev

## Quick start

This repository is built with [just](https://github.com/casey/just) and links the dotfiles with [GNU Stow](https://www.gnu.org/software/stow/). It is an attempt to set up a minimal environment for development and entertainment on arch linux.

### List of commands

```bash
just --list
```

### New machine

Some files are encrypted with [git-crypt](https://github.com/AGWA/git-crypt); linking aborts while the repo is locked.

```bash
sudo pacman -S --needed git git-crypt just stow
git clone git@github.com:CRAG666/dotfiles.git ~/Git/dotfiles
cd ~/Git/dotfiles
git-crypt unlock
just p53   # or: just l14
just scroll
```

### After a git pull

```bash
just link     # relink every group; Stow aborts without changes on a conflict
just status   # what Stow would add, without touching HOME
just etc-status   # deployed copies of etc/ that differ from the repo
just drift    # packages installed but not declared, and declared but missing
```

### Phone (Termux)

```bash
just phone
```

---
repo: "ziyics/dotfiles"
name: "dotfiles"
description: "My personal dotfiles"
readmeQualityOk: true
url: "https://github.com/ziyics/dotfiles"
language: "Shell"
languages: ["Shell"]
languagePcts: [99]
topics: ["dotfiles", "chezmoi", "ghostty", "herdr", "rex", "vim", "zsh"]
stars: 16
forks: 2
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2021-10-10T02:57:07Z"
lastCommitAt: "2026-12-29T14:36:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 94
undervaluedScore: 64
maintainers: ["ziyics"]
openGraphImageUrl: "https://opengraph.githubassets.com/9830bfeb36fe5700f9466e992c9c306023b2c219bb6b068ec7d1da9a3e1b326d/ziyics/dotfiles"
---

# ziyics's dotfiles

## Contents

Managed with [mise](https://mise.jdx.dev/).

- [Vim](https://github.com/ziyics/dotfiles/blob/HEAD/dot_vimrc) with Vim-Plug
- [Zsh](https://github.com/ziyics/dotfiles/blob/HEAD/dot_zshrc) with Zinit, fzf, and zoxide on macOS and Linux
- [tmux](https://github.com/ziyics/dotfiles/blob/HEAD/dot_tmux.conf), and [herdr](https://github.com/ziyics/dotfiles/blob/HEAD/dot_config/herdr/config.toml)
- [macOS preferences](https://github.com/ziyics/dotfiles/blob/HEAD/mise.macos-defaults.toml) for the keyboard, trackpad, Dock, Finder, and power
- [Homebrew](https://github.com/ziyics/dotfiles/blob/HEAD/mise.unix.toml) for Unix CLI tools, macOS apps and fonts
- [Apt](https://github.com/ziyics/dotfiles/blob/HEAD/mise.unix.toml) for Linux prerequisites; [WinGet and Scoop](https://github.com/ziyics/dotfiles/blob/HEAD/mise.windows.toml) for Windows packages

## Setup

Install [mise](https://mise.jdx.dev/installing-mise.html) and make sure Git is on `PATH`.

```sh
git clone https://github.com/ziyics/dotfiles.git
cd dotfiles && mise bootstrap
```

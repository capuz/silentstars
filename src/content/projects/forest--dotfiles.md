---
repo: "forest/dotfiles"
name: "dotfiles"
description: "I ❤️ dotfiles"
readmeQualityOk: true
url: "https://github.com/forest/dotfiles"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [46, 29]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2022-01-22T19:07:12Z"
lastCommitAt: "2026-12-29T05:35:05Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 85
undervaluedScore: 50
maintainers: ["forest"]
openGraphImageUrl: "https://opengraph.githubassets.com/99c5f60718675a99fbcc34cc8db975fb16ccbdbb7912121fd5a953d323d5b7d5/forest/dotfiles"
---

# Forest's Dotfiles

I :heart: dotfiles.

## About

I use native Zsh on macOS with Starship, fzf, and Git shortcuts from `zsh/git`.
[Mise](https://mise.jdx.dev/bootstrap.html) manages dotfiles and development tools.
Homebrew manages system packages and applications.

## Whats in it?

- Defaults for vim, tmux, git, iex, psql, and zsh shell.
- Version management for elixir, erlang, ruby, node, etc (via. mise)
- Lots of aliases for common commands.
- Installation software via [homebrew](https://brew.sh/). See Brewfile.
- [Starship](https://starship.rs/) terminal prompt configuration.
- [Hammerspoon](https://www.hammerspoon.org/) configuration for macOS automation.
- [Dash](https://kapeli.com/dash) settings for offline docs and code snippets.
- [iTerm](https://iterm2.com/) themes
- [Nerd Fonts](https://www.nerdfonts.com/)

## Install

On a new Mac, clone this repository into `~/dotfiles` and run `./bootstrap.sh` there.
The script installs Homebrew, Git, and mise if needed, trusts `mise.toml`, and runs `mise bootstrap`.
Run `./set-defaults.sh` separately for my macOS defaults.

From `~/dotfiles`, preview or repeat setup with a version of mise that supports bootstrap hooks:

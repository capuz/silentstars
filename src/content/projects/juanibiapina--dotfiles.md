---
repo: "juanibiapina/dotfiles"
name: "dotfiles"
description: "Keyboard-first dotfiles for terminal-centric development with tmux, Neovim, and coding agents."
readmeQualityOk: true
url: "https://github.com/juanibiapina/dotfiles"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [66]
topics: ["neovim", "tmux", "dotfiles", "zsh", "nix", "nixos", "nixos-configuration"]
stars: 33
forks: 6
openIssues: 0
closedIssues: 65
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2012-08-09T13:48:31Z"
lastCommitAt: "2026-12-29T11:57:54Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 100
undervaluedScore: 60
maintainers: ["juanibiapina", "zerocoding-app[bot]", "Beehtrix"]
openGraphImageUrl: "https://opengraph.githubassets.com/51bbb04018a886a3fb7e6cfc4ed49a4d15e701b11061b392fb2497339008f79a/juanibiapina/dotfiles"
discussionCount: 0
---

# Juan's Dotfiles

## About

Keyboard-first dotfiles for terminal-centric development with tmux, Neovim, and coding agents.

## Software

- OS: MacOS, [NixOS](https://nixos.org/)
- WM: [OmniWM](https://omniwm.app)
- Shell: [zsh](https://wiki.archlinux.org/title/Zsh)
- Terminal: [Ghostty](https://ghostty.org/)
- Editor: [neovim](https://neovim.io/)
- Browser: [Firefox](https://www.mozilla.org/en-US/firefox/developer/)

## Directory Structure

- cli: Contains `dev`, a CLI tool for running scripts using [sub](https://github.com/juanibiapina/sub)
- dotfiles: Files that are symlinked to the home directory when running 'make'. The first level directory is the name of the software (for separating files for specific programs) and inside this directory files should match the target directory structure in the home directory.
- nix: Nix configuration for all hosts, including home manager.

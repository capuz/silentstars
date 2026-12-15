---
repo: "lucascaton/dotfiles"
name: "dotfiles"
description: "My personal dotfiles"
readmeQualityOk: true
url: "https://github.com/lucascaton/dotfiles"
homepage: "https://www.lucascaton.com/2012/04/29/my-dotfiles"
language: "Shell"
languages: ["Shell"]
languagePcts: [98]
topics: ["dotfiles", "shell", "macos", "linux", "zsh", "bash"]
stars: 26
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2012-04-29T15:22:44Z"
lastCommitAt: "2026-12-15T10:04:51Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 73
undervaluedScore: 51
maintainers: ["lucascaton"]
openGraphImageUrl: "https://opengraph.githubassets.com/fbe201187bebf0908f06e0ec49faf6334811e94c6a3082e46e4f33291a26cd58/lucascaton/dotfiles"
---

# Lucas Caton's dotfiles

A selection of my dot-files that work on both **macOS** and **Linux**.

You may find some of them useful, but mostly they are here for me.

## Overview

This is designed to provide a reproducible, portable development environment that can be set up on
any new machine with a single command. It manages shell configuration, git settings, editor configs,
Homebrew packages, and custom CLI utilities.

## Editor settings

Settings and snippets for my editors of choice:

- [VS Code](https://github.com/lucascaton/dotfiles/tree/main/other_files/vscode)
- [Vim](https://github.com/lucascaton/vimfiles)

## Agent skills

`files/agents/` is symlinked to `~/.agents` and holds my agent skills:

- [`local-kanban`](https://github.com/lucascaton/dotfiles/blob/HEAD/files/agents/skills/local-kanban/SKILL.md): plans work as a local kanban board of
  numbered, standalone `_tasks/NNN.md` tasks, each a thin end-to-end slice implemented in a fresh
  agent session.

Third-party skills are installed with the [`skills` CLI](https://www.skills.sh), which records them
in `files/agents/.skill-lock.json`. Their files are gitignored.

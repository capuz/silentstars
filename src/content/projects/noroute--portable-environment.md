---
repo: "noroute/portable-environment"
name: "portable-environment"
description: "a minimal Mac shell environment config (zsh, antidote, Emacs, claude, tmux)"
readmeQualityOk: true
url: "https://github.com/noroute/portable-environment"
language: "Python"
languages: ["Python", "Emacs Lisp"]
languagePcts: [54, 36]
stars: 7
forks: 3
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2010-03-10T14:11:12Z"
lastCommitAt: "2026-12-04T18:15:09Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 83
undervaluedScore: 55
maintainers: ["noroute"]
openGraphImageUrl: "https://opengraph.githubassets.com/30861b7f42d06a781f04f1e905d18d5101012ac326814263373705ce95874006/noroute/portable-environment"
---

# portable-environment

Portable minimal, opinionated dotfiles for Mac, managed with [rcm](https://github.com/thoughtbot/rcm).

## What's included

### Shell (zsh + antidote)

[Antidote](https://getantidote.github.io/) plugin manager, with a configuration approach based on [zdotdir](https://github.com/getantidote/zdotdir). Plugins are declared in a single `.zsh_plugins.txt` file and organized by category:

- **Completions** — [fzf-tab](https://github.com/Aloxaf/fzf-tab) for fuzzy Tab completion, [zsh-completions](https://github.com/zsh-users/zsh-completions) for extra definitions, [ez-compinit](https://github.com/mattmc3/ez-compinit) for fast init
- **Editing** — sensible keybindings (Home/End/Delete just work), emacs and vi mode support
- **History** — shared across sessions, deduplication, substring search with Up/Down
- **Utilities** — macOS helpers (`cdf`, `flushdns`), safe `rm`/`mv`/`cp`, `extract` for any archive, git aliases (`gst`, `gco`, `gl`, `gp`, etc.)
- **Fish-like features** — syntax highlighting, autosuggestions (right-arrow to accept), history substring search

### Prompt

[Starship](https://starship.rs/) cross-shell prompt.

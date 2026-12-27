---
repo: "LandonSchropp/dotfiles"
name: "dotfiles"
description: "Settings and preferences"
readmeQualityOk: true
url: "https://github.com/LandonSchropp/dotfiles"
language: "Ruby"
languages: ["Ruby", "Shell", "Lua"]
languagePcts: [35, 34, 31]
stars: 27
forks: 3
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2013-01-09T06:46:08Z"
lastCommitAt: "2026-12-27T16:40:33Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 99
undervaluedScore: 62
maintainers: ["LandonSchropp"]
openGraphImageUrl: "https://opengraph.githubassets.com/d44d6e9a20752f73729211812c2387a89ff399b135f67b3df17c57f7bb145968/LandonSchropp/dotfiles"
---

# Dotfiles

This is a collection of scripts for setting up my personal development environment. It's meant to
get a new environment completely configured as fast as possible on a clean install of macOS.

After running through the installation scripts and instructions, you'll have an environment
configured with the following tools.

- **[Homebrew](http://mxcl.github.com/homebrew/)**: The de facto package manager for macOS.
- **[Git](https://git-scm.com/)**: Everyone's favorite distributed version control system.
- **[Neovim](https://neovim.io/)**: The world's best text editor. My Neovim configuration includes
  [AstroNvim](https://astronvim.com/), a "distribution", as well as a ton of customization.

In addition, these dotfiles install a ton of small, useful command-line utilities and
system applications, which can be viewed in the [Brewfile](https://github.com/LandonSchropp/dotfiles/blob/HEAD/Brewfile).

## Prerequisites

Before anything else, install any pending system updates.

```sh
softwareupdate -ia
```

Then, install [Xcode](https://apps.apple.com/app/xcode/id497799835), select it and accept the license.

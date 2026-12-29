---
repo: "peikk0/dotfiles"
name: "dotfiles"
description: "My dotfiles -- Mirror of https://gitlab.com/peikk0/dotfiles"
readmeQualityOk: true
url: "https://github.com/peikk0/dotfiles"
homepage: "https://gitlab.com/peikk0/dotfiles"
language: "Lua"
languages: ["Lua"]
languagePcts: [70]
topics: ["dotfiles", "vim", "mutt", "git", "tmux", "bash", "linux", "osx", "wezterm", "fish"]
stars: 6
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2013-02-03T22:10:38Z"
lastCommitAt: "2026-12-29T10:07:54Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 79
undervaluedScore: 81
maintainers: ["peikk0"]
openGraphImageUrl: "https://opengraph.githubassets.com/a8127194ce625846fa874f4e626a83ee646d51b6b6f66b33891acb403fe451e0/peikk0/dotfiles"
postedAt: "2026-11-19T12:09:36.224Z"
---

# Dotfiles

My `~/.config/` directory, for Arch Linux and macOS, managed with [yadm](https://yadm.io/).

## Features

- **Theme:** [Catppuccin](https://catppuccin.com/) Mocha (dark) and Latte (light)
- **Fonts:** [Monaspace](https://monaspace.githubnext.com/) ([Nerd Font](https://github.com/ryanoasis/nerd-fonts) variant: Monaspice) and [Noto](https://fonts.google.com/noto)
- **GTK theme:** [Catppuccin GTK](https://github.com/Fausto-Korpsvart/Catppuccin-GTK-Theme)
- **Icon theme:** [Papirus](https://github.com/PapirusDevelopmentTeam/papirus-icon-theme)
- **Cursor theme:** [Catppuccin Mocha Dark](https://github.com/catppuccin/cursors)
- **Terminal:** [WezTerm](https://wezterm.org/) + [tmux](https://github.com/tmux/tmux)
- **Shell:** [fish](https://fishshell.com/) + [Starship](https://starship.rs/)
- **Editor:** [Neovim](https://neovim.io/)
- **XDG:** Mostly [XDG Base Directory](https://specifications.freedesktop.org/basedir-spec/latest/) compliant

## Installation

```sh
yadm clone https://gitlab.com/peikk0/dotfiles.git -w ~/.config --bootstrap
```

## Development

Commits are checked by [pre-commit](https://pre-commit.com/), which `mise` installs. In a clone, set it up with:

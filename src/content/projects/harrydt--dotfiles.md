---
repo: "harrydt/dotfiles"
name: "dotfiles"
description: "My personal dotfiles"
readmeQualityOk: true
url: "https://github.com/harrydt/dotfiles"
language: "Lua"
languages: ["Lua", "Shell"]
languagePcts: [65, 30]
topics: ["dotfiles", "neovim-dotfiles", "neovim-configs", "kitty-config", "archlinux-dotfiles", "hyprland", "hyprland-config"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2017-06-04T01:51:09Z"
lastCommitAt: "2026-12-15T15:05:14Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 80
undervaluedScore: 42
maintainers: ["harrydt"]
openGraphImageUrl: "https://opengraph.githubassets.com/859896e037e074f64da161db0ebe816166ed957de735ef2d3a17bb965b1ca12c/harrydt/dotfiles"
---

# Stow
These dotfiles are managed by [GNU stow](https://www.gnu.org/software/stow/)
- Clone the repo
- Change directory to `dotfiles`\
  `cd ~/dotfiles`
- Run GNU stow on each config, for example:\
  `stow nvim`

# dotfiles/nvim/.config/nvim

## Install Instructions

 > Install requires Neovim 0.9+. Always review the code before installing a configuration.

Clone the repository and install the plugins:

```sh
git clone git@github.com:harrydt/dotfiles ~/.config/harrydt/dotfiles
```

Open Neovim with this config:

```sh
NVIM_APPNAME=harrydt/dotfiles/nvim/.config/nvim nvim
```

## Plugins

### ai

+ [olimorris/codecompanion.nvim](https://dotfyle.com/plugins/olimorris/codecompanion.nvim)
### bars-and-lines

+ [SmiteshP/nvim-navic](https://dotfyle.com/plugins/SmiteshP/nvim-navic)
### colorscheme

+ [catppuccin/nvim](https://dotfyle.com/plugins/catppuccin/nvim)
### completion

+ [zbirenbaum/copilot.lua](https://dotfyle.com/plugins/zbirenbaum/copilot.lua)
+ [fang2hou/blink-copilot](https://dotfyle.com/plugins/fang2hou/blink-copilot)
### diagnostics

+ [folke/trouble.nvim](https://dotfyle.com/plugins/folke/trouble.nvim)

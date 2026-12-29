---
repo: "floatdrop/rex.nvim"
name: "rex.nvim"
description: "An IDE inside Rex: Neovim with a native project tree, splits, search and Git as Rex panes"
readmeQualityOk: true
url: "https://github.com/floatdrop/rex.nvim"
language: "Lua"
languages: ["Lua"]
languagePcts: [99]
topics: ["code-review", "coding-agents", "ide", "lua", "neovim", "nvim", "rex", "rex-plugin", "rex-terminal", "superlogical"]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-28T10:10:40Z"
lastCommitAt: "2026-12-29T13:48:16Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 30
maintainers: ["floatdrop"]
openGraphImageUrl: "https://opengraph.githubassets.com/628fd9e5994f0cd00796b774a76446af7a1503bb5dbcaebcc97e564eec98e171/floatdrop/rex.nvim"
---

# rex.nvim

An IDE inside the [Rex](https://www.superlogical.com/rex/) terminal. Neovim edits the text, and the file tree, the splits, the tabs and the terminals around it are Rex panes.

On its own, Neovim draws its splits, tabs and file tree inside one terminal pane, while Rex has splits and tabs of its own around it. rex.nvim hands Neovim's windows to Rex instead. `:vsplit` opens a Rex pane and `:tabedit` opens a Rex tab, even when it's a plugin that calls them.

There are two ways to use it:

- **[The bundled config](#the-bundled-config)** is a complete setup made for Rex, and what the pictures show.
- **[Your own config](#your-own-config)** is the one you already have in `~/.config/nvim`, with your keys and plugins.

[This post](https://strukchinsky.ru/blog/rex-nvim/) explains how it works, with more screenshots.

## Install

You'll need Neovim 0.12 or 0.13, `git`, `rg` and Rex Server 1.1.0-preview.4 or later.

```sh
git clone https://github.com/floatdrop/rex.nvim ~/.config/rex/rex_nvim
echo 'require("rex_nvim")()' >> ~/.config/rex/init.lua
echo '. ~/.config/rex/rex_nvim/nvim.sh' >> ~/.zshrc   # or ~/.bashrc
rex config reload
```

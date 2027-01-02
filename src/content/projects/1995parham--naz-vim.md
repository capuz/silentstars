---
repo: "1995parham/naz.vim"
name: "naz.vim"
description: "Naz Neovim Theme 🥺"
readmeQualityOk: true
url: "https://github.com/1995parham/naz.vim"
language: "Lua"
languages: ["Lua"]
languagePcts: [100]
topics: ["vim", "colorscheme", "vim-colorscheme", "tomorrow-night"]
stars: 17
forks: 1
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2015-11-21T22:00:39Z"
lastCommitAt: "2027-01-02T10:40:16Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 36
maintainers: ["1995parham"]
openGraphImageUrl: "https://opengraph.githubassets.com/01d566853af762bb3369a7b5faa35559d20c074ffa3bb788c10b2e739486c79f/1995parham/naz.vim"
---

# naz.vim

Naz (ناز) means cute in Persian, and it is also a neighbourhood in Fardis, near Karaj in Iran, that gave this theme its name. It starts from Tomorrow Night and makes it warmer and brighter.

- 🌙 **Dark and warm**, with bright colours that are easy to tell apart.
- 🌳 **Made for Tree-sitter**, and for the older syntax files too.
- 🧠 **Knows your language server.** A constant, a parameter and a deprecated function each look different.
- 🔭 **Ready for [Telescope](https://github.com/nvim-telescope/telescope.nvim) and [nvim-cmp](https://github.com/hrsh7th/nvim-cmp).**
- 🪶 **One Lua file**, with no settings and nothing else to install.

## Install

With [lazy.nvim](https://github.com/folke/lazy.nvim):

```lua
{
  '1995parham/naz.vim',
  lazy = false,
  priority = 1000,
  config = function()
    vim.cmd.colorscheme('naz')
  end,
}
```

With the plugin manager inside Neovim 0.12 and newer:

```lua
vim.pack.add({ 'https://github.com/1995parham/naz.vim' })
vim.cmd.colorscheme('naz')
```

```bash
git clone https://github.com/1995parham/naz.vim ~/.config/nvim/pack/themes/start/naz.vim
```

Then add this to your `init.lua`:

```lua
vim.cmd.colorscheme('naz')
```

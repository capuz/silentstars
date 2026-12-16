---
repo: "rachartier/tiny-cmdline.nvim"
name: "tiny-cmdline.nvim"
description: "A Neovim plugin that repositions the cmdline as a centered floating window, powered by Neovim's native ui2 system."
readmeQualityOk: true
url: "https://github.com/rachartier/tiny-cmdline.nvim"
language: "Lua"
languages: ["Lua"]
languagePcts: [100]
topics: ["neovim", "neovim-plugins", "nvim", "nvim-plugin"]
stars: 229
forks: 7
openIssues: 2
closedIssues: 16
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2026-04-09T11:51:33Z"
lastCommitAt: "2026-12-16T14:43:46Z"
status: "thriving"
tags: []
healthScore: 73
undervaluedScore: 19
maintainers: ["rachartier", "gregorias", "yavorski"]
openGraphImageUrl: "https://opengraph.githubassets.com/861cee62592f0e4dbb9d76a7a12f481c30d8b6460b8705a99e854986d207dcd3/rachartier/tiny-cmdline.nvim"
---

# 📍tiny-cmdline.nvim

A Neovim plugin that repositions the cmdline as a centered floating window, powered by Neovim's native `ui2` system.

## Table of Contents

- [Requirements](#requirements)
- [Installation](#installation)
- [Configuration](#configuration)
- [Highlight Groups](#highlight-groups)
- [Events](#events)
- [How It Works](#how-it-works)
- [Integrations](#integrations)
  - [blink.cmp](#blinkcmp)
  - [nvim-cmp](#nvim-cmp)
  - [mini.cmdline](#minicmdline)
  - [Default (built-in) completion](#default-built-in-completion)
- [Troubleshooting](#troubleshooting)

## Requirements

- Neovim >= 0.12
- `cmdheight=0` (better to have for `ui2`)
- `ui2` must be enabled explicitly:
  ```lua
  require("vim._core.ui2").enable({})
  ```

## Installation

The plugin is setup-less: it auto-initializes on `UIEnter` with sensible defaults. No `setup()` call is required.

There are three ways to configure it:

- **Minimal**: just install and set `cmdheight=0`
- **`vim.g`**: set `vim.g.tiny_cmdline` before the plugin loads (no `setup()` needed)
- **`setup()`**: explicit call, takes priority over `vim.g`

### vim.pack (Neovim built-in, >= 0.12)

Minimal:

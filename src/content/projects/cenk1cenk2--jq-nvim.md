---
repo: "cenk1cenk2/jq.nvim"
name: "jq.nvim"
description: "Run jq and variants like yq or gojq in an interactive window in Neovim and process the current buffer."
readmeQualityOk: true
url: "https://github.com/cenk1cenk2/jq.nvim"
language: "Lua"
languages: ["Lua"]
languagePcts: [100]
topics: ["neovim-plugin", "nvim-plugin"]
stars: 30
forks: 1
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-09-13T13:58:53Z"
lastCommitAt: "2026-12-18T22:25:31Z"
status: "thriving"
tags: []
healthScore: 100
undervaluedScore: 33
maintainers: ["cenk1cenk2"]
openGraphImageUrl: "https://opengraph.githubassets.com/38b2cacf6db97235d9a904d20aa5a68724ac9bbce25057c856cc1c9be9a9e887/cenk1cenk2/jq.nvim"
---

# jq.nvim

Run `jq` and variants like `yq` or `gojq` in an interactive window in Neovim and process the current buffer.

## Features

- Run `jq` in an interactive window in Neovim.
- Ability to run variants of `jq` like `yq` or `gojq`.
- Copy the output of the process.
- Ability to write the output of `jq` back to a file.

## Installation

Requires Neovim 0.11 or newer.

### `lazy.nvim`

```lua
{
  "cenk1cenk2/jq.nvim",
  dependencies = {
    -- https://github.com/MunifTanjim/nui.nvim
    "MunifTanjim/nui.nvim",
    -- https://github.com/grapp-dev/nui-components.nvim
    "grapp-dev/nui-components.nvim",
  },
}
```

## Configuration

### Setup

Plugin requires no setup by default. However if you want to change the default settings for good, then you can call it.

```lua
require("jq").setup()
```

You can find the default configuration file and available options [here](https://github.com/cenk1cenk2/jq.nvim/blob/main/lua/jq/config.lua).

## Usage

This plugin only exposes one interface that toggles to UI.

All the following options are **optional**.

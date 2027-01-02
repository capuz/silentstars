---
repo: "RicardoRyn/nvim"
name: "nvim"
description: "My neovim configuration."
readmeQualityOk: true
url: "https://github.com/RicardoRyn/nvim"
language: "Lua"
languages: ["Lua"]
languagePcts: [100]
topics: ["neovim", "neovim-configuration", "nvim", "nvim-config", "nvim-configs", "nvim-configuration"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-08-16T02:02:31Z"
lastCommitAt: "2027-01-02T10:38:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 71
maintainers: ["RicardoRyn"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e0d7aec07f1d39fd7ee33a6d4279ed7310edf72706b5a25a632a6166d26176d/RicardoRyn/nvim"
---

# My Neovim Configuration

English | [简体中文](https://github.com/RicardoRyn/nvim/blob/HEAD/docs/README.zh-CN.md)

> **Important**
>
> This is NOT a Neovim distribution, but my personal configuration, shared for reference.
>
> This config uses the built-in `vim.pack` plugin manager and the `vim._core.ui2` message UI.
> Requires Neovim 0.13 or later.
> Please use the stable release of Neovim; nightly versions are not supported.

## Try It

Set a different `NVIM_APPNAME` to run in an isolated Neovim environment without
affecting existing config, plugins, or sessions:

```bash
# use jj
jj git clone https://github.com/RicardoRyn/nvim "${XDG_CONFIG_HOME:-$HOME/.config}/nvim-rr"
NVIM_APPNAME=nvim-rr nvim

# or
# use git
git clone https://github.com/RicardoRyn/nvim "${XDG_CONFIG_HOME:-$HOME/.config}/nvim-rr"
NVIM_APPNAME=nvim-rr nvim
```

> Other mirrors:
>
> - [Gitee](https://gitee.com/RicardoRyn/nvim) (For Chinese users)
> - [Codeberg](https://codeberg.org/RicardoRyn/nvim)
> - [Tangled](https://tangled.org/ricardoryn.tngl.sh/nvim)

After the first launch:

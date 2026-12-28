---
repo: "hikiuzrx/Hikiuvim"
name: "Hikiuvim"
description: "hiki personal neovim config"
readmeQualityOk: true
url: "https://github.com/hikiuzrx/Hikiuvim"
language: "Lua"
languages: ["Lua"]
languagePcts: [81]
topics: ["lazyvim", "lua", "neovim", "neovim-config"]
stars: 17
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-05-02T00:44:38Z"
lastCommitAt: "2026-12-28T12:12:34Z"
lastReleaseAt: "2026-12-28T12:12:52Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 72
undervaluedScore: 29
maintainers: ["hikiuzrx"]
openGraphImageUrl: "https://opengraph.githubassets.com/e785037eb70f6c53ee3ebc4b224e0457a8bcfdc4f0e8700e4f39db64a38f604a/hikiuzrx/Hikiuvim"
---

Personal Neovim configuration built on [lazy.nvim](https://github.com/folke/lazy.nvim).  
Theme: [oxocarbon.nvim](https://github.com/nyoom-engineering/oxocarbon.nvim) · Leader: `Space`

---

## Showcase

---

## Workflow

---

## Quick Install

One command installs everything (dependencies, Nerd Font, config, plugins) on **macOS** (Homebrew) or **Linux** (apt / pacman / dnf):

```bash
curl -fsSL https://raw.githubusercontent.com/hikiuzrx/Hikiuvim/master/install.sh | bash
```

Want the optional extras too (inline images, mermaid diagrams, trash support)?

```bash
curl -fsSL https://raw.githubusercontent.com/hikiuzrx/Hikiuvim/master/install.sh | bash -s -- --full
```

The script:

1. Installs `git`, `ripgrep`, `node` and Neovim **0.11+** (falls back to the official release on distros with an old package).
2. Installs the **JetBrainsMono Nerd Font**. Set it as your terminal font to see icons.
3. Backs up any existing `~/.config/nvim` (plus its data, state and cache) to `*.bak.<timestamp>`.
4. Clones this repo and runs `:Lazy sync` headlessly, so the first `nvim` launch is ready to go.

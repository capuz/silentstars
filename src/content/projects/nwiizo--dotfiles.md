---
repo: "nwiizo/dotfiles"
name: "dotfiles"
description: "📖 Personal dotfiles and system configurations - Development environment settings and customizations by nwiizo 📖"
readmeQualityOk: true
url: "https://github.com/nwiizo/dotfiles"
language: "Lua"
languages: ["Lua", "Shell"]
languagePcts: [54, 34]
topics: ["setting", "tmux-configs", "vim-configuration", "bashrc-configs", "ssh-config", "git-configuration", "dotfiles", "fish", "nvim-configs"]
stars: 13
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2017-07-06T06:52:13Z"
lastCommitAt: "2026-12-29T11:29:33Z"
lastReleaseAt: "2026-08-01T17:49:39Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 86
undervaluedScore: 55
maintainers: ["nwiizo"]
openGraphImageUrl: "https://opengraph.githubassets.com/9af55bc8b9374f1fe4604e8e88d1f1bdc1a6b54f42ce605e73442d52cfe63d96/nwiizo/dotfiles"
---

# dotfiles

Personal dotfiles for macOS. Paste a prompt below into Claude Code or Codex,
or [run the scripts directly](#setup). See the [directory index](#documentation-map)
to find the settings for a tool.

## Setup prompts

### Set up a new Mac

Start with Git and Homebrew installed. [Japanese input](#japanese-input) is optional.

```text
Set up this Mac using https://github.com/nwiizo/dotfiles. Use the existing
checkout if available. Otherwise clone it into ~/ghq/github.com/nwiizo/dotfiles.

Read AGENTS.md and README.md at the repository root. Preserve local changes
and personal settings. Run ./scripts/bootstrap.sh and let it handle links
and backups. If a step fails, diagnose it and resume from that step.
Leave macOS preferences, input methods and account sign-ins to me.

Run brew bundle check --file Brewfile and ./scripts/audit-agent-config.sh.
Verify that Fish and Neovim start. Report in Japanese what worked, where
any backups were saved, and what still needs my attention.
```

### Relink an existing Mac

Use this after a checkout update moves or retires configuration files.

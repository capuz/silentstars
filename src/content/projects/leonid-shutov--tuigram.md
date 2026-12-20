---
repo: "leonid-shutov/tuigram"
name: "tuigram"
description: "Terminal UI Client for Telegram 📟"
readmeQualityOk: true
url: "https://github.com/leonid-shutov/tuigram"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [75]
topics: ["telegram", "terminal", "tui", "chat-client", "cli", "keyboard-driven", "kitty-graphics-protocol", "linux", "macos", "messenger"]
stars: 62
forks: 6
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 9
createdAt: "2025-10-06T20:04:30Z"
lastCommitAt: "2026-12-20T14:55:47Z"
lastReleaseAt: "2026-11-20T12:46:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 57
maintainers: ["leonid-shutov", "dependabot[bot]", "jotenakis2"]
openGraphImageUrl: "https://opengraph.githubassets.com/bcf5fbf4887b9829ba4a77312f9efb5c1cd6b843a9d3572ba1a3a8f84afe00ea/leonid-shutov/tuigram"
---

# 📟 tuigram — Telegram Terminal UI Client

A lightweight Telegram client for the terminal, built on
[OpenTUI](https://github.com/anomalyco/opentui) and [mtcute](https://github.com/mtcute/mtcute),
with Vim-flavored navigation.

## Install

**Linux / macOS**, the quickest way:

```sh
curl -fsSL https://raw.githubusercontent.com/leonid-shutov/tuigram/master/install.sh | bash
```

It needs nothing preinstalled: it brings its own Node.js into `~/.local/lib/tuigram` and puts
`tuigram` in `~/.local/bin`. Open a new terminal afterwards. `tuigram upgrade` updates it;
`rm -rf ~/.local/lib/tuigram ~/.local/bin/tuigram` removes it.

**Windows**, in PowerShell:

```powershell
irm https://raw.githubusercontent.com/leonid-shutov/tuigram/master/install.ps1 | iex
```

The same, without admin rights: its own Node.js and `tuigram` go into
`%LOCALAPPDATA%\Programs\tuigram`, which is added to your PATH. `tuigram upgrade` updates it, and
this removes it, keeping your sign-in and settings:

```powershell
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/leonid-shutov/tuigram/master/install.ps1))) -Uninstall
```

**Homebrew**:

```sh
brew install leonid-shutov/tap/tuigram
```

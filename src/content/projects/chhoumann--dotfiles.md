---
repo: "chhoumann/dotfiles"
name: "dotfiles"
description: "Christian's dotfiles."
readmeQualityOk: true
url: "https://github.com/chhoumann/dotfiles"
language: "Shell"
languages: ["Shell", "Lua"]
languagePcts: [66, 24]
topics: ["dotfiles"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2022-05-28T20:45:18Z"
lastCommitAt: "2026-12-26T12:02:51Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 59
maintainers: ["chhoumann"]
openGraphImageUrl: "https://opengraph.githubassets.com/f17df592ce498da4d407e801f4e898a274a514524181c73b0933ac3ba4e1ae9a/chhoumann/dotfiles"
---

# Dotfiles

Automated macOS development environment setup with Homebrew, dotbot, and system preferences automation.

Read about my tools & workflows: https://bagerbach.com/blog/developer-workflow-on-windows-using-wsl-tmux-and-vscode

## Quick Start (Fresh Mac)

```bash
# 1. Install Homebrew
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# 2. Clone this repo
mkdir -p ~/Developer
git clone https://github.com/chhoumann/dotfiles ~/Developer/dotfiles
cd ~/Developer/dotfiles

# 3. Run bootstrap (installs everything!)
./bootstrap.sh
```

That's it! The bootstrap script will:
- Install Xcode Command Line Tools
- Install all packages from Brewfile (CLI tools + GUI apps)
- Install and configure Vite+ as the preferred Node runtime manager
- Create necessary directories
- Symlink the stable dotfile profiles
- Apply macOS system preferences (optional)
- Enable Touch ID for sudo (optional)
- Configure git user info

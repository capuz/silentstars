---
repo: "glnds/dotfiles"
name: "dotfiles"
description: ":blue_heart:."
readmeQualityOk: true
url: "https://github.com/glnds/dotfiles"
language: "Shell"
languages: ["Shell"]
languagePcts: [90]
topics: ["vimrc", "tmux-conf"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2015-05-06T19:02:38Z"
lastCommitAt: "2026-12-07T12:28:46Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 96
undervaluedScore: 71
maintainers: ["glnds"]
openGraphImageUrl: "https://opengraph.githubassets.com/df0195d0258bd523a8f39e67014982bccf69161c5f16b1efdcbc54f30de1fe49/glnds/dotfiles"
---

# Dotfiles

Personal dotfiles for a terminal-centric dev environment on macOS.

## Fresh Mac setup

From an out-of-the-box Apple Silicon Mac to a working environment. Run the steps in order: later
steps depend on earlier ones.

> **Important**
>
> This repo is public. Keys, tokens, and machine-specific identity config never go in it.
> Everything marked **(untracked)** below is created by hand or copied from the old machine over
> a trusted channel (AirDrop, encrypted USB). SSH private keys are the exception: generate new ones.

### Step 1: command line tools + Homebrew

```console
xcode-select --install
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
eval "$(/opt/homebrew/bin/brew shellenv)"   # current zsh session only; fish config handles it later
```

### Step 2: SSH keys (untracked)

`.gitconfig` rewrites `https://github.com/` to SSH, so **every** GitHub clone after the symlink
step (LazyVim plugins, tmux plugins, your repos) needs a working key first.

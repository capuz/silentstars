---
repo: "PedroZappa/.dotfiles"
name: ".dotfiles"
description: "Zedro's .dotfiles system configuration."
readmeQualityOk: true
url: "https://github.com/PedroZappa/.dotfiles"
language: "Shell"
languages: ["Shell", "Lua"]
languagePcts: [68, 24]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-09-20T16:52:02Z"
lastCommitAt: "2026-12-29T07:59:41Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 78
undervaluedScore: 63
maintainers: ["PedroZappa"]
openGraphImageUrl: "https://opengraph.githubassets.com/0da015b055900776973576e37d295ddccd243dfb4e3b356521a3280bf250f044/PedroZappa/.dotfiles"
---

# zedro-dotfiles

Installation instructions to my favourite digital tools.

___

## Table o'Contents

    ~

___

### Cloning `zedro-dotfiles`

```sh
git clone git@github.com:PedroZappa/.dotfiles.git ~/.dotfiles
git submodule update --init --recursive --progress

# to update submodules
git submodule update --remote --merge
``` 

#### Bootstrap symlinks and OS-local config

```sh
make install ARGS=--dry-run   # preview
make install                  # idempotent ln -sfn + ~/.gitconfig.local + zsh cache
```

`scripts/setup.sh` links the shell, editor, terminal, and OpenCode configs and
writes `~/.gitconfig.local` with the OS-appropriate credential helper
(`osxkeychain` on macOS, `cache` on Linux). `~/.zprofile` is intentionally
machine-local (Homebrew/Rust setup).

#### Run regression checks

```sh
make check   # runs scripts/*/*.test.sh, OpenCode secret/memory audits, and git diff --check
```

___

## Setup i3
```sh
ln -s ~/.dotfiles/i3/config ~/.config/i3/config
```

___

## Setup [bash](https://www.gnu.org/software/bash/)

```sh
ln -s ~/.dotfiles/.bashrc ~/.bashrc
ln -s ~/.dotfiles/.bash_aliases ~/.bash_aliases
```
___

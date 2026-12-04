---
repo: "JanSky520/skyvim"
name: "skyvim"
description: "A lightweight Vim-inspired terminal text editor written in C, featuring Tree-sitter syntax highlighting, UTF-8 support, modal editing, and a Catppuccin Mocha theme."
readmeQualityOk: true
url: "https://github.com/JanSky520/skyvim"
language: "C"
languages: ["C"]
languagePcts: [98]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-01-24T08:46:38Z"
lastCommitAt: "2026-12-04T04:38:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 38
maintainers: ["JanSky520"]
openGraphImageUrl: "https://opengraph.githubassets.com/d98c63e57cefe210305c767c553cc1bf84755157824842f0e8038e06e2dd03d5/JanSky520/skyvim"
---

# SkyVim

English · [简体中文](https://github.com/JanSky520/skyvim/blob/HEAD/README.zh-CN.md) · [User guide](https://github.com/JanSky520/skyvim/blob/HEAD/docs/guide.md)

SkyVim is a Vim-style terminal editor for code, Markdown, images, and binary files. It is written in a single C11 source file and runs on macOS and Linux.

## Build and install

You need Git, GNU Make, a C compiler, and the Tree-sitter C library and headers. Use Tree-sitter 0.25 or newer with the default grammars.

| Platform | Install dependencies |
| --- | --- |
| macOS with Homebrew | `xcode-select --install`, then `brew install tree-sitter pkgconf` |
| Arch Linux | `sudo pacman -S --needed base-devel git pkgconf tree-sitter` |
| Debian / Ubuntu | `sudo apt install build-essential git pkg-config libtree-sitter-dev` |
| Alpine Linux | `apk add build-base git pkgconf tree-sitter-dev` |

```sh
git clone https://github.com/JanSky520/skyvim.git
cd skyvim
make deps
make -j4
./svim README.md
```

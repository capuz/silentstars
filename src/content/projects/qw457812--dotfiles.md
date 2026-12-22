---
repo: "qw457812/dotfiles"
name: "dotfiles"
description: "My dotfiles on macOS, Fedora Asahi Remix, and Termux, managed with Chezmoi."
readmeQualityOk: true
url: "https://github.com/qw457812/dotfiles"
language: "TypeScript"
languages: ["TypeScript", "Lua"]
languagePcts: [53, 36]
topics: ["macos", "dotfiles", "nvim", "pi", "termux", "chezmoi", "asahi-fedora-remix"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-09-13T14:41:32Z"
lastCommitAt: "2026-12-22T10:41:17Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 74
maintainers: ["qw457812"]
openGraphImageUrl: "https://opengraph.githubassets.com/385f091e4058d125d97f8a5dbe435913e9c42f5d018d54144537fe8cba2a4217/qw457812/dotfiles"
---

# Dotfiles

I use [chezmoi](https://www.chezmoi.io/) to manage my dotfiles on macOS,
Fedora Asahi Remix, Omarchy, Android (Termux), native Windows, and Arch Linux on WSL.
These hosts share [a Neovim configuration](https://github.com/qw457812/dotfiles/blob/HEAD/dot_config/nvim/). On WSL, Windows
handles keyboard mappings and [TigerCode input](https://github.com/qw457812/dotfiles/blob/HEAD/private_Library/Rime/).

| Host | Keyboard | Rime frontend | Package declarations |
| --- | --- | --- | --- |
| macOS | [Goku / Karabiner-Elements](https://github.com/qw457812/dotfiles/blob/HEAD/dot_config/karabiner.edn) | [Squirrel](https://github.com/qw457812/dotfiles/blob/HEAD/private_Library/Rime/squirrel.custom.yaml) | [Brewfile](https://github.com/qw457812/dotfiles/blob/HEAD/system-packages/manifests/macos/Brewfile) |
| Fedora Asahi Remix | [Kanata](https://github.com/qw457812/dotfiles/blob/HEAD/dot_config/kanata/config.kbd.tmpl) on the built-in MacBook keyboard | [Fcitx5 Rime](https://github.com/qw457812/dotfiles/blob/HEAD/dot_local/share/fcitx5/rime/) | [mise / DNF](https://github.com/qw457812/dotfiles/blob/HEAD/system-packages/manifests/fedora/mise.toml) |

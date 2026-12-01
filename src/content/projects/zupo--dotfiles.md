---
repo: "zupo/dotfiles"
name: "dotfiles"
description: "My personal, macOS-targeted, dotfiles. Use as inspiration, but at your own risk."
readmeQualityOk: true
url: "https://github.com/zupo/dotfiles"
language: "Nix"
languages: ["Nix", "Python"]
languagePcts: [59, 27]
stars: 15
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2019-03-02T20:50:51Z"
lastCommitAt: "2026-12-01T11:57:46Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 97
undervaluedScore: 66
maintainers: ["zupo"]
openGraphImageUrl: "https://opengraph.githubassets.com/29a08300d75474d939eedc900e2698449bd8b7f773c753ad5e04e6fd63040d11/zupo/dotfiles"
---

# .files

These are my dotfiles. Take anything you want, but at your own risk.

They are used for configuring several of my environments:
 * MacBook with [nix-darwin](https://github.com/nix-darwin/nix-darwin),
 * user account on a shared company NixOS server.

```
  ~/work/dotfiles/
  ├── flake.nix                   # Define all machines
  ├── flake.lock                  # Lock all dependencies
  │
  ├── common/                     # Shared modules across all systems
  │   ├── ai.nix
  │   ├── codex-config-merge.py  # keeps codex's config.toml writable
  │   ├── direnv.nix
  │   ├── files.nix
  │   ├── gitconfig.nix
  │   ├── tools.nix
  │   ├── vim.nix
  │   └── zsh.nix
  │
  ├── darwin/
  │   ├── zbook.nix               # nix-darwin for my MacBook
  │   └── home.nix                # Home Manager for my MacBook
  │
  ├── .secrets.env                # Environment variables for secrets (git-ignored)
  ├── mkcert/                     # development certificates
  └── vscode/                     # VS Code settings
```

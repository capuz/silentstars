---
repo: "mi2428/dotfiles"
name: "dotfiles"
description: "No description, website, or topics provided."
readmeQualityOk: true
url: "https://github.com/mi2428/dotfiles"
language: "Lua"
languages: ["Lua"]
languagePcts: [49]
stars: 11
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2016-08-13T02:16:06Z"
lastCommitAt: "2026-12-21T13:47:07Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 90
undervaluedScore: 67
maintainers: ["mi2428"]
openGraphImageUrl: "https://opengraph.githubassets.com/73b86fa5e3e4dffa2598e58da66ab8e5d745c2f7f16aea63d53216d592ddd220/mi2428/dotfiles"
---

# dotfiles

Shell environment since 2016.
Currently:

- Daily stack: [Ghostty](https://ghostty.org/), fish, [OpenCode](https://opencode.ai/), [OMP](https://omp.sh/), [Herdr](https://herdr.dev/) (for AI agents), tmux (for humans), and Neovim.
- Primary font: [Summer Ghost](https://github.com/mi2428/font-summer-ghost), a custom Japanese monospace font blend for Ghostty.
  Run `task fonts.install` after activation to build, validate, and install it; Nerd Font glyphs come from Ghostty's built-in fallback.
- Terminal theme: [Catppuccin](https://github.com/catppuccin/catppuccin), usually [Mocha](https://catppuccin.com/palette/). [Herdr Omarchy Catppuccin](https://github.com/mi2428/herdr-omarchy-catppuccin) for Omarchy's Hyprland desktop.
- Managed state is split between [Nix](https://github.com/nix-community/home-manager) and [chezmoi](https://github.com/twpayne/chezmoi): `flake.nix` and `home/` define the steady state, while `chezmoi/` handles bootstrap and encrypted secrets.

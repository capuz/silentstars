---
repo: "wcygan/dotfiles"
name: "dotfiles"
description: "Nix-based Development Environment"
readmeQualityOk: true
url: "https://github.com/wcygan/dotfiles"
homepage: "http://wcygan.github.io/dotfiles/"
language: "Python"
languages: ["Python"]
languagePcts: [88]
stars: 194
forks: 16
openIssues: 5
closedIssues: 7
watchers: 8
contributors: 4
recentReleases: 0
createdAt: "2023-03-10T04:06:04Z"
lastCommitAt: "2026-12-26T20:49:00Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 84
undervaluedScore: 40
maintainers: ["wcygan"]
openGraphImageUrl: "https://opengraph.githubassets.com/4677a758ed880fb967e56e327f85227adeb5de68dea40b995096d5e8f0b0e112/wcygan/dotfiles"
---

# Dotfiles

Modern developer configuration with safe installation and Nix package management.

## Installation

```bash
git clone https://github.com/wcygan/dotfiles.git
cd dotfiles
./bootstrap.sh
```

Bootstrap uses Nix Python 3.13 to run setup from this checkout. A full install
waits for verification. Use `./bootstrap.sh plan` to preview the role and links.

| Role | Automatic selection | Tools |
| --- | --- | --- |
| minimal | Linux or WSL with at most 2 GiB of memory, even with a desktop | Fish, Starship, direnv, zoxide, fzf, ripgrep, Git, Neovim, tmux, Python and uv |
| workstation | Apple Silicon macOS, other WSL or Linux desktops | Core and infrastructure tools, Rust, Node, Zed and media tools |
| server | Other headless Linux hosts | Fish, Git, Neovim, tmux, monitoring and infrastructure tools |
| [embedded](#embedded-webos-shell) | Explicit remote operation only | Private Fish, Starship and ripgrep on ARM64 webOS |

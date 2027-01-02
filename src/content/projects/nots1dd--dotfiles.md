---
repo: "nots1dd/dotfiles"
name: "dotfiles"
description: "My Hyprland Ricing (Gruvbox Theme)"
readmeQualityOk: true
url: "https://github.com/nots1dd/dotfiles"
language: "Shell"
languages: ["Shell"]
languagePcts: [57]
topics: ["gruvbox-dark", "hyprland-arch", "hyprland-rice", "rofi-config", "rofi-scripts"]
stars: 9
forks: 1
openIssues: 1
closedIssues: 3
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-04-09T13:14:27Z"
lastCommitAt: "2027-01-02T10:39:36Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 60
undervaluedScore: 39
maintainers: ["nots1dd"]
openGraphImageUrl: "https://opengraph.githubassets.com/244795a248bd3abcfafb843fe5f9c06ac3a2b5d31b3595c38f97409dba8529e8/nots1dd/dotfiles"
---

# niri + noctalia dotfiles

Personal dotfiles managed with [chezmoi](https://www.chezmoi.io/). The desktop uses [niri](https://github.com/YaLTeR/niri), [Noctalia v5](https://github.com/noctalia-dev/noctalia), PipeWire, xwayland-satellite, and GNOME's screencast portal.

## Fresh Arch Linux installation

```bash
sh -c "$(curl -fsLS get.chezmoi.io)" -- init --apply https://github.com/nots1dd/dotfiles
```

Or, from a cloned repository:

```bash
git clone https://github.com/nots1dd/dotfiles ~/dotfiles
~/dotfiles/install.sh
```

The Arch bootstrap installs `packages/arch.txt` with `pacman -Syu`, enables NetworkManager, Bluetooth, power-profiles-daemon, and the user's PipeWire services, deploys the dotfiles, installs Oh My Fish, deploys bobthefish, and refreshes the font cache. It asks for sudo credentials and does not reboot or shut down the machine.

On other distributions, install niri, Noctalia v5, and the equivalents of the packages in `packages/arch.txt`, then run the same chezmoi command. Configuration deployment works independently of the Arch package bootstrap.

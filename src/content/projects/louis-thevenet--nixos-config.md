---
repo: "louis-thevenet/nixos-config"
name: "nixos-config"
description: "Mirror of https://git.ltvnt.com/louis-thevenet/nixos-config"
readmeQualityOk: true
url: "https://github.com/louis-thevenet/nixos-config"
language: "Nix"
languages: ["Nix"]
languagePcts: [97]
topics: ["nixos-config", "nixos-configuration", "nixos-dotfiles", "niri"]
stars: 39
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-08-04T19:08:11Z"
lastCommitAt: "2026-12-27T15:29:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 43
maintainers: ["louis-thevenet"]
openGraphImageUrl: "https://opengraph.githubassets.com/c1769b0b90ee4ede8d998cab5399cfc71e2a3fb31c54be707c2d478e17e93fb0/louis-thevenet/nixos-config"
---

# NixOS Niri flake setup

## Features

- Hyprland (Hypridle, Hyprlock, Hyprpaper, Command Center)
- Niri (with mostly the same wayland DE)
- Nix Flakes
- Theme handled by [Stylix](https://github.com/danth/stylix)
- Automatic light and dark themes
- Multiple hosts
- Home config as a Nix Module
- Home Impermanence (on Akatosh)
- Secrets Management

## NixOS Config

```rust
 hosts
├──  akatosh
│   ├──  default.nix
│   ├──  hardware-configuration.nix
│   └──  sops.nix
├──  arkay
│   ├──  default.nix
│   ├──  hardware-configuration.nix
│   └──  sops.nix
├──  common
│   ├──  global
│   ├──  optional
│   ├──  secrets.yaml
│   └──  users
├──  dagon
│   ├──  adguardhome.nix
│   ├──  anubis.nix
│   ├──  default.nix
│   ├──  glance.nix
│   ├──  hardware-configuration.nix
│   ├──  hugo.nix
│   ├──  jellyfin.nix
│   ├──  karakeep.nix
│   ├──  nextcloud.nix
│   ├──  nginx.nix
│   ├──  restic.nix
│   ├──  secrets.yaml
│   └──  sops.nix
└──  magnus
	├──  default.nix
	├──  hardware-configuration.nix
	└──  sops.nix
```

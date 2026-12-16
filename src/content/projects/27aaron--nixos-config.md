---
repo: "27Aaron/nixos-config"
name: "nixos-config"
description: "❄️ My Nix flake for macOS desktops, NixOS desktops, and homelab servers."
readmeQualityOk: true
url: "https://github.com/27Aaron/nixos-config"
language: "Nix"
languages: ["Nix"]
languagePcts: [99]
topics: ["flake-parts", "home-manager", "nix", "nix-darwin", "nix-flakes", "nixos", "nixos-config", "preservation"]
stars: 8
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2021-08-15T14:02:26Z"
lastCommitAt: "2026-12-16T09:11:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 90
undervaluedScore: 72
maintainers: ["27Aaron"]
openGraphImageUrl: "https://opengraph.githubassets.com/a1133d1950e6ca9db3cf36798acf4907219515b9613ba644e422292436f14a81/27Aaron/nixos-config"
---

## Overview

A Nix flake for NixOS hosts.

- **Ephemeral root:** `/` is a tmpfs wiped on every boot; only state registered with [preservation](https://github.com/nix-community/preservation) survives.
- **Storage:** LUKS2 with FIDO2 or TPM2 unlock, Btrfs subvolumes, btrbk snapshots of the persistent volume, and an encrypted swapfile for hibernation.
- **Desktop:** Umbriel with the Noctalia shell and Noctalia Greeter, PipeWire, and Fcitx5 with Rime.
- **Gaming:** Steam (GE-Proton, DW-Proton), GameMode, and MangoHud; game libraries sit on a Btrfs subvolume excluded from snapshots.
- **Secrets:** sops-nix with encrypted files in a separate private repository.
- **Modules:** auto-discovered; everything outside `core/` is opt-in, so host files stay limited to feature toggles.

## Hosts

| Host | Machine | Role |
|---|---|---|
| Argus | Proxmox VM | LAN DNS filter (AdGuard Home, mosdns) |
| Charon | Proxmox VM | LAN gateway and proxy (mihomo) |
| Hydra | Proxmox VM | AI gateway (magpie, mihomo-lite) |
| Hermes | MECHREVO WUJIE 14XA | laptop |
| Selene | Beelink SER6 Pro VEST | Umbriel desktop |

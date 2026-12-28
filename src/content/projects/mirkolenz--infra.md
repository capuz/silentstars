---
repo: "mirkolenz/infra"
name: "infra"
description: "Nix-based configuration for my machines"
readmeQualityOk: true
url: "https://github.com/mirkolenz/infra"
homepage: "https://www.mirkolenz.com"
language: "Nix"
languages: ["Nix"]
languagePcts: [86]
topics: ["dotfiles", "flake", "linux", "macos", "nix", "nixos", "nixos-configuration", "home-manager", "neovim", "nix-darwin"]
stars: 24
forks: 0
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-03-07T13:44:16Z"
lastCommitAt: "2026-12-28T14:29:40Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 52
maintainers: ["mirkolenz", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e92b179240e55b8122dfd5a57e439ad4069a0c7134df665b5a17abefdfe881f3/mirkolenz/infra"
---

# Infra

NixOS, nix-darwin and Home Manager configurations, managed with `flakectl`.

```shell
nix run github:mirkolenz/infra -- --help
```

## Layout

`import-tree` loads every file in `modules/` into `flake.modules.<class>.<bucket>`, grouped by the option path it configures.

- `options/` declares options.
- `modules/` holds stateless config shared by all hosts, a rollback reverts it.
- `modules/hosts/` holds stateful config that a rollback cannot undo: disks, accounts, LUKS unlocking, 1Password items and backups.
  Hosts set it explicitly, shared modules never default it.

The state versions in [identity.nix](https://github.com/mirkolenz/infra/blob/HEAD/modules/core/identity.nix) are the shared exception.

## NixOS

### Deployment

Builds and activates on the host of the same name, sudo uses the forwarded SSH agent or `--ask-sudo-password`.

```shell
nix run . -- deploy MACHINE [--operation boot] [--host ADDRESS]
```

### Installation

**Check the device ID first, disko erases the disk.**

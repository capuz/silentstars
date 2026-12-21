---
repo: "shikanime-labs/machines"
name: "machines"
description: "NixOS, nix-darwin, and WSL machine configurations for Shikanime"
readmeQualityOk: true
url: "https://github.com/shikanime-labs/machines"
language: "Nix"
languages: ["Nix"]
languagePcts: [96]
topics: ["dotfiles", "home-manager", "nix", "flakes", "nix-darwin", "nixos"]
stars: 5
forks: 3
openIssues: 39
closedIssues: 167
watchers: 1
contributors: 3
recentReleases: 2
createdAt: "2020-12-15T18:43:57Z"
lastCommitAt: "2026-12-21T07:30:12Z"
lastReleaseAt: "2026-11-03T15:46:53Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 96
undervaluedScore: 91
maintainers: ["yorha-operator", "shikanime", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3bbb35c409fb50a6b9ae9b2dfad5bd13b7a701ff4b937c8ba916cadc702b64ef/shikanime-labs/machines"
---

# Machines

Shikanime's machine configuration repository for NixOS, nix-darwin, and related
shared home modules.

## What This Repo Contains

This flake is the source of truth for the machines I manage. It wires together:

- host-specific NixOS and nix-darwin configurations
- shared system modules for Linux and Darwin
- shared Home Manager modules
- encrypted secrets with `sops-nix`
- distributed build and deployment helpers
- a `devenv` shell for repository tooling

## Repository Layout

### `flake.nix`

The flake entry point. It imports the module sets and exposes the host
configurations and build outputs.

### `modules/nixos/hosts/` and `modules/darwin/hosts/`

Per-machine entry points.

- `modules/nixos/hosts/<name>/configuration.nix` is the main NixOS host
  definition
- `modules/darwin/hosts/<name>/darwin-configuration.nix` is the nix-darwin host
  definition
- `modules/nixos/hosts/<name>/users/<user>/home-configuration.nix` contains
  host-specific Home Manager config
- `modules/nixos/hosts/<name>/facter.json` stores hardware facts for hosts that
  rely on `nixos-facter`

Current hosts:

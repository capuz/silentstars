---
repo: "runarsf/dotfiles"
name: "dotfiles"
description: "❄️ Personal NixOS configuration"
readmeQualityOk: true
url: "https://github.com/runarsf/dotfiles"
language: "Nix"
languages: ["Nix"]
languagePcts: [76]
topics: ["dotfiles", "linux", "neovim", "nix", "nixos"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2017-09-17T20:06:09Z"
lastCommitAt: "2026-12-05T12:24:25Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 84
undervaluedScore: 68
maintainers: ["runarsf", "Boiing587"]
openGraphImageUrl: "https://opengraph.githubassets.com/0a2fce74966b904b397d5b0e6fcf631e6d0bde48cc5b69067f4151e171fdcfda/runarsf/dotfiles"
---

# NixOS Configuration ❄️

## Getting Started

> **Note**
>
> Before installing, it can be beneficial to add your user to `nix.settings.trusted-users` (e.g., `/etc/nixos/configuration.nix` if you just installed), as the `nh` wrapper sets the options `extra-substituters` and `extra-trusted-public-keys`, which are silently ignored if set by non-trusted users.
> This can significantly reduce the time needed for building.

First you will need an SSH key with access to the sops-protected vault and authentication access to your GitHub account.
Place it in `~/.ssh/id_nix`.

```nix
export NIX_CONFIG="extra-experimental-features = nix-command flakes pipe-operators"
eval $(ssh-agent); ssh-add ~/.ssh/id_nix

nix run .#niks -- os boot .#my-hostname
reboot

passwd
```

## Updating the Flake

The `update` package can be used to update the flake.
It updates the flake inputs, locks the inputs defined in [`releaseLockedInputs`](https://github.com/runarsf/dotfiles/blob/HEAD/packages/updates/default.nix) to the latest release (including dependants), and updates instances of git fetchers[^fetchers] in the config.

```nix
nix run .#update
```

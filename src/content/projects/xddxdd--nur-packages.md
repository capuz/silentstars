---
repo: "xddxdd/nur-packages"
name: "nur-packages"
description: "Lan Tian's NUR Packages"
readmeQualityOk: true
url: "https://github.com/xddxdd/nur-packages"
language: "Nix"
languages: ["Nix"]
languagePcts: [79]
stars: 55
forks: 8
openIssues: 5
closedIssues: 30
watchers: 2
contributors: 21
recentReleases: 0
createdAt: "2021-09-14T05:31:57Z"
lastCommitAt: "2026-12-15T15:04:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 96
undervaluedScore: 52
maintainers: ["xddxdd"]
openGraphImageUrl: "https://opengraph.githubassets.com/a0ee9f33b01e0c4773b9ecc17f315e57ff42c83759ad6fcf64b059ec74c79505/xddxdd/nur-packages"
---

# Lan Tian's NUR Packages

## Warning

This NUR contains packages customized for my own use. These packages reside categories starting with `lantian`. I do not ensure that they stay backwards compatible or functionally stable, nor do I accept any requests to tailor them for public use.

Packages in all other categories are for public use. I will try my best to minimize changes/customizations on them, and accept issues and pull requests for them.

## How to use

```nix
# flake.nix
{
  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    nur-xddxdd = {
      url = "github:xddxdd/nur-packages";
      inputs.nixpkgs.follows = "nixpkgs";
    };
  };

  outputs = { self, nixpkgs, ... }@inputs: {
    nixosConfigurations.default = nixpkgs.lib.nixosSystem {
      system = "x86_64-linux";
      modules = [
        # Add packages from this repo
        inputs.nur-xddxdd.nixosModules.setupOverlay

        # Setup QEMU userspace emulation that works with Docker
        inputs.nur-xddxdd.nixosModules.qemu-user-static-binfmt

        # Binary cache (optional, see guide below)
        inputs.nur-xddxdd.nixosModules.nix-cache-attic
      ];
    };
  };
}
```

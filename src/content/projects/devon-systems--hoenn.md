---
repo: "devon-systems/hoenn"
name: "hoenn"
description: "NixOS, nix-darwin, and Home Manager configurations, ft. niri+noctalia dotfiles + homelab."
readmeQualityOk: true
url: "https://github.com/devon-systems/hoenn"
language: "Nix"
languages: ["Nix"]
languagePcts: [65]
topics: ["nix-flake", "nixos", "nix-darwin", "dotfiles", "home-manager", "niri"]
stars: 251
forks: 3
openIssues: 1
closedIssues: 14
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2024-02-29T22:06:45Z"
lastCommitAt: "2026-12-18T22:26:39Z"
lastReleaseAt: "2024-08-04T18:11:50Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 39
maintainers: ["alyraffauf", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8725ce3cffdf74d125621631122c9e34567a18687d0e9293290df9c746379314/devon-systems/hoenn"
---

# hoenn

Nix configuration for personal machines and household services. Hoenn manages
NixOS, nix-darwin, Home Manager, system-manager, and my k3s cluster.

See also [Johto](https://github.com/devon-systems/johto) for the homelab,
[Sinnoh](https://github.com/devon-systems/sinnoh) for production services, and
[Kanto](https://github.com/devon-systems/kanto) for shared inference.

## Architecture

| Host                                                  | Platform   | Flake output                      |
| ----------------------------------------------------- | ---------- | --------------------------------- |
| [`lilycove`](https://github.com/devon-systems/hoenn/blob/HEAD/nix/hosts/nixos/lilycove/README.md)      | NixOS      | `nixosConfigurations.lilycove`    |
| [`mauville`](https://github.com/devon-systems/hoenn/blob/HEAD/nix/hosts/nixos/mauville/README.md)      | NixOS      | `nixosConfigurations.mauville`    |
| [`petalburg`](https://github.com/devon-systems/hoenn/blob/HEAD/nix/hosts/nixos/petalburg/README.md)    | NixOS      | `nixosConfigurations.petalburg`   |

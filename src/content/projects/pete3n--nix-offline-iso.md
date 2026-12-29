---
repo: "pete3n/nix-offline-iso"
name: "nix-offline-iso"
description: "Repo for creating offline NixOS installation ISOs"
readmeQualityOk: true
url: "https://github.com/pete3n/nix-offline-iso"
language: "Shell"
languages: ["Shell", "Python", "Nix"]
languagePcts: [49, 29, 22]
topics: ["installer", "iso", "nix", "nixos", "offline-capable"]
stars: 33
forks: 2
openIssues: 0
closedIssues: 4
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2024-01-23T01:31:40Z"
lastCommitAt: "2026-12-29T00:12:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 49
maintainers: ["pete3n"]
openGraphImageUrl: "https://opengraph.githubassets.com/72b7b9d1b5ff41bae1a4dea1d00ba3534497b6f6b0b37ed8259f3ddce7d2e8cf/pete3n/nix-offline-iso"
---

# nix-offline-iso

This repo provides [NixOS](https://nixos.org) ISO builders for offline and proxied networks.
The offline installation ISOs save every dependency in the ISO's store, and 
proxied installs source flake inputs through a reverse-proxy / Nix binary cache 
server. Each installer variant comes with a NixOS community version and a
[Determinate Nix](https://determinate.systems) version.

## Installers

| Variant | Nix | Installer Interface | Network |
|---|---|---|---|
| nixos-cli-offline | Nixos.org | CLI + script | Completely offline |
| nixos-graphical-offline | Nixos.org | Gnome + Calamares | Completely offline |
| nixos-graphical-proxied | Nixos.org | Gnome + Calamares | Reverse-proxy |
| determinate-cli-offline | Determinate | CLI + script | Completely offline |
| determinate-cli-proxied | Determinate | CLI + script | Reverse-proxy |

---
repo: "Keyruu/shinyflakes"
name: "shinyflakes"
description: "✨❄️ my nix* configurations (NixOS, NeoVim, Quadlet)"
readmeQualityOk: true
url: "https://github.com/Keyruu/shinyflakes"
language: "Nix"
languages: ["Nix"]
languagePcts: [64]
topics: ["nix-flake", "nixos", "podman", "opentofu"]
stars: 38
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-04-12T08:48:28Z"
lastCommitAt: "2026-12-26T20:29:45Z"
status: "thriving"
tags: []
healthScore: 100
undervaluedScore: 56
maintainers: ["Keyruu"]
openGraphImageUrl: "https://opengraph.githubassets.com/360cf0c4e2f0d69c8dc91f0a0ec691c09f447a045e85890cbe18f1147abf7b95/Keyruu/shinyflakes"
---

# ✨ shinyflakes ❄️

My personal Nix setup for a homelab, a VPS, Linux workstations, and an Android
terminal. Because if it's not in Git, did it even happen?

[Machines](#machines) · [Framework](#framework) ·
[Build and deploy](#build-and-deploy) · [Nix-on-Droid](#nix-on-droid)

## Machines

| Flake output                        | What it does                                                                                                                   |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| [`glass`](https://github.com/Keyruu/shinyflakes/blob/HEAD/modules/hosts/glass/)     | Home server and ZFS NAS. Runs Immich, Forgejo, Copyparty, Home Assistant, Jellyfin, Navidrome, the *arr stack, and monitoring. |
| [`shard`](https://github.com/Keyruu/shinyflakes/blob/HEAD/modules/hosts/shard/)     | Hetzner VPS and public edge. Runs Caddy with Coraza, Pocket ID for SSO, and Headscale.                                         |

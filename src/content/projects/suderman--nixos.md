---
repo: "suderman/nixos"
name: "nixos"
description: "system configurations & dotfiles"
readmeQualityOk: true
url: "https://github.com/suderman/nixos"
language: "Nix"
languages: ["Nix"]
languagePcts: [70]
stars: 44
forks: 1
openIssues: 0
closedIssues: 11
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2022-10-31T16:21:54Z"
lastCommitAt: "2026-12-09T17:11:37Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 54
maintainers: ["suderman", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/79f55b0daa265ae46d8e113e8fdfd4417ce0f015fa5abfa9b56849ef8a19c947/suderman/nixos"
---

# NixOS fleet & dotfiles

One NixOS flake runs my personal infrastructure: four machines at home, one
offsite at work, a small VPS in the cloud, and two laptops, all on Tailscale. A
fifth home machine, `bot`, is joining the fleet.

Every host has a three-letter name that doubles as a private TLD. Blocky DNS,
Traefik, and a custom CA kept in agenix give internal services trusted HTTPS at
URLs like `https://jellyfin.lux`, `https://hass.hub`, and `https://git.kit`,
from home or anywhere on the tailnet.

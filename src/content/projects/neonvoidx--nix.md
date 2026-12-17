---
repo: "neonvoidx/nix"
name: "nix"
description: "NixOS Setup w/ Flakes & Home Manager"
readmeQualityOk: true
url: "https://github.com/neonvoidx/nix"
language: "Nix"
languages: ["Nix"]
languagePcts: [73]
stars: 20
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-12-10T06:29:22Z"
lastCommitAt: "2026-12-17T22:59:31Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 55
maintainers: ["neonvoidx"]
openGraphImageUrl: "https://opengraph.githubassets.com/83ecb40a190360dc2eb8fecb5d315cf9cba5f91346ad1bd1c4d9ceab27f30b1a/neonvoidx/nix"
---

# NixOS Configuration

My NixOS configuration using [Den](https://github.com/denful/den),
[flake-parts](https://flake.parts/), and [import-tree](https://github.com/denful/import-tree).

## Structure

| Path | Purpose |
| --- | --- |
| `modules/hosts.nix` | Host attributes and user assignments |
| `modules/hosts/<host>/default.nix` | Host aspects and hardware-specific settings |
| `modules/users/<user>/<user>.nix` | User aspects and included features |
| `modules/<category>/` | Reusable aspects, one file per aspect |
| `modules/desktop/noctalia/` | Noctalia shell, greeter, Umbriel, and Luciole aspects |
| `hosts/<host>/hardware-configuration.nix` | Generated hardware configuration |
| `assets/` | Images, scripts, shaders, and editable application settings |
| `secrets/` | SOPS-encrypted secrets and setup instructions |
| `modules/flake-inputs.nix` | Flake inputs; `flake.nix` is generated |

All `.nix` files under `modules/` are discovered automatically. An aspect becomes
active when included by a host, user, or bundle. Host-specific values belong in
host attributes; personal values belong in user attributes in `modules/hosts.nix`.

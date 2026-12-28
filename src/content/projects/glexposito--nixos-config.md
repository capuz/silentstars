---
repo: "glexposito/nixos-config"
name: "nixos-config"
description: "Dendritic NixOS config with Umbriel, Mango and Noctalia, plus local LLMs on a 16 GB AMD GPU."
readmeQualityOk: true
url: "https://github.com/glexposito/nixos-config"
language: "Nix"
languages: ["Nix"]
languagePcts: [100]
topics: ["dendritic", "dotfiles", "flake-parts", "home-manager", "llama-cpp", "nixos", "nixos-config", "noctalia", "umbriel", "wayland"]
stars: 13
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-19T07:52:16Z"
lastCommitAt: "2026-12-28T07:57:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 43
maintainers: ["glexposito", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7f366c3166a4c874c137d230a5206710ebd147d0d9d3f16d497df971a33a4f2e/glexposito/nixos-config"
---

# nixos-config

Dendritic NixOS config with Umbriel, Mango and Noctalia, plus [local LLMs](https://github.com/glexposito/nixos-config/blob/HEAD/modules/features/ai/) on a 16 GB AMD GPU.

## What you get

- **A polished desktop:** [Umbriel](https://github.com/noctalia-dev/umbriel) and [Noctalia](https://github.com/noctalia-dev/noctalia) set up to work together, with one Gruvbox look across the desktop, editors and terminals. [Mango](https://github.com/mangowm/mango) and GNOME are there too: add them to your host and you can switch between them on the login screen.
- **Local AI that fits a 16 GB GPU:** llama.cpp presets for models up to 30B, tuned on real hardware, with the [measured speeds](https://github.com/glexposito/nixos-config/blob/HEAD/modules/features/ai/README.md#benchmarks). They're already connected to the [Pi](https://pi.dev/) coding agent.
- **Easy to pick apart:** each feature lives in one file or folder. Want gaming? Add `nixos.gaming` to your host's `modules` list.

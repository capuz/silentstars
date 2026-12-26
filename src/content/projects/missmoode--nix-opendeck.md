---
repo: "missmoode/nix-opendeck"
name: "nix-opendeck"
description: "Nix derivation, compatibility patches, and Home Manager module for declaratively installing OpenDeck and plugins for your Stream Deck"
readmeQualityOk: true
url: "https://github.com/missmoode/nix-opendeck"
language: "Nix"
languages: ["Nix", "Python"]
languagePcts: [78, 20]
topics: ["nix", "nixos", "opendeck", "nix-flake", "streamdeck", "home-manager", "macos", "streamdeck-plugins"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 11
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-03T09:16:41Z"
lastCommitAt: "2026-12-26T10:29:02Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 54
maintainers: ["missmoode", "nixopendeck-ci[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a6c2b769b964a46e3a1696d75a3af096f37a3c149cac31b06c84980064e2f8c1/missmoode/nix-opendeck"
---

# OpenDeck on Nix

nix-opendeck packages [OpenDeck](https://github.com/nekename/OpenDeck) for Nix, with a
curated selection of plugins alongside reusable helpers for packaging more.

OpenDeck plugins and application settings can be managed declaratively through Home
Manager. Plugins can also be wrapped into custom OpenDeck packages. The project includes
patches to support plugins loaded directly from the Nix store.

This is useful on NixOS, where plugins installed through OpenDeck's GUI may fail because
they expect a conventional Linux environment. On other platforms, nix-opendeck still
provides declarative plugin management.

This is my first attempt at packaging software for Nix, made out of a personal need for
my Stream Deck to just work on NixOS. As such, I use it myself and will continue
maintaining it for as long as I do. In the spirit of Nix, I'm making it public and doing
what I can to make it useful for everyone.

As this began as both a personal tool and a learning exercise, I
[made use of LLM assistance during development](#llm-usage-disclosure).

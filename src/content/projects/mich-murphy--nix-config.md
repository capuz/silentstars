---
repo: "mich-murphy/nix-config"
name: "nix-config"
description: "Configuration files for nixos/nix-darwin"
readmeQualityOk: true
url: "https://github.com/mich-murphy/nix-config"
language: "Nix"
languages: ["Nix", "JavaScript", "Rust"]
languagePcts: [52, 25, 21]
stars: 13
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2022-09-08T02:34:00Z"
lastCommitAt: "2026-12-22T08:52:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 62
maintainers: ["mich-murphy"]
openGraphImageUrl: "https://opengraph.githubassets.com/74dc9677c06171e4fe574439539858710abca2cac3ae50f10faa4cc985b514a7/mich-murphy/nix-config"
---

# Nix configuration

This flake configures two hosts. [nix-darwin](https://github.com/nix-darwin/nix-darwin)
manages the Mac's system and apps.
[Home Manager](https://nix-community.github.io/home-manager/) manages the user
environment: inside the Mac configuration, and standalone on dev-01.

| Host | Machine | Flake output | Apply with |
| --- | --- | --- | --- |
| `mut1ny` | MacBook Pro, user `michael` | `darwinConfigurations.mut1ny` | `sudo darwin-rebuild switch --flake .` |
| `dev-01` | Ubuntu VM on Azure, Home Manager only | `homeConfigurations."dev@dev-01"` | the CI `deploy` job after each push to `main` |

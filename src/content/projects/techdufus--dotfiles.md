---
repo: "TechDufus/dotfiles"
name: "dotfiles"
description: "My Omarchy and macOS machines, converged by one command with mise bootstrap."
readmeQualityOk: true
url: "https://github.com/TechDufus/dotfiles"
language: "Shell"
languages: ["Shell", "TypeScript"]
languagePcts: [57, 25]
topics: ["neovim", "bash", "dotfiles", "archlinux", "hammerspoon", "hyprland", "macos", "mise", "omarchy", "zsh"]
stars: 419
forks: 63
openIssues: 4
closedIssues: 18
watchers: 4
contributors: 4
recentReleases: 0
createdAt: "2022-12-06T21:23:24Z"
lastCommitAt: "2026-12-12T18:39:37Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 95
undervaluedScore: 36
maintainers: ["TechDufus"]
openGraphImageUrl: "https://opengraph.githubassets.com/8f8c88763238afb4c4f2d0710db7e41ace5da01e894aaf5b47cd0e88b19944a7/TechDufus/dotfiles"
fundingLinks: ["GITHUB:https://github.com/TechDufus"]
---

**One command to converge a whole machine: Omarchy or macOS.**

# dotfiles

My personal dotfiles, applied with [mise](https://mise.jdx.dev/bootstrap.html). **Omarchy and macOS are the supported profiles.**

| Profile | OS / session |
| --- | --- |
| `omarchy` | Omarchy (Hyprland), on laptops or desktops |
| `macos` | macOS (Apple Silicon) |

Profiles describe the operating system and session, not the chassis. The wrapper and Taskfile recognize Omarchy by OS ID or an installation at `~/.local/share/omarchy` or `/usr/share/omarchy`; an explicit `DOTFILES_PROFILE` takes precedence. On Omarchy, its native tooling owns the desktop and gaming stack.

Other systems stop with `unsupported machine`. The earlier Ansible provisioning version, which also covered Ubuntu, Fedora and WSL, is tagged [`ansible-final`](https://github.com/TechDufus/dotfiles/tree/ansible-final).

> **Note**
>
> This is one person's machine, not a framework: it carries my identity, keymap and app choices. Take pieces from [Steal this](#steal-this), or fork the whole thing with [Make it yours](#make-it-yours).

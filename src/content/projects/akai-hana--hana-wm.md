---
repo: "akai-hana/hana-wm"
name: "hana-wm"
description: "🪷 Modular X11 Window Manager"
readmeQualityOk: true
url: "https://github.com/akai-hana/hana-wm"
language: "Zig"
languages: ["Zig"]
languagePcts: [94]
topics: ["x11", "manager", "tiling", "tiling-window-manager", "twm", "xorg", "linux", "x-server", "xlibre", "ziglang"]
stars: 7
forks: 0
openIssues: 3
closedIssues: 3
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2026-01-06T15:57:35Z"
lastCommitAt: "2026-11-28T12:12:31Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 58
maintainers: ["akai-hana"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1129102846/3fad05a6-684a-481f-9b95-93ed4938b99e"
discussionCount: 0
---

# hana【花】
###### A comfy X11 Window Manager written in Zig.

> **Warning**
>
> hana is still in development.
>
> I'm almost done with hana's first stable release, but I'm still working on polishing everything. \
> You may see statements on this README that are still a WiP.

---

### Quick anchors

- [Introduction](#introduction)
    - [About 花](#about-花)
    - [Motivations](#motivations)
- [Installation](#installation)
    - [Permissions](#permissions)
- [Showcase](#showcase)
- [Body](#body)
    - [Architecture](#architecture)
    - [Configuration](#configuration)
        - [Config discovery](#config-discovery)
        - [Checking config](#checking-config)
    - [Current limitations](#current-limitations)
- [Development](#development)
    - [Dev loop](#dev-loop)
    - [Harness](#harness-end-to-end-scenarios)
    - [Testing](#testing)
    - [Extending hana](#extending-hana)

---

# Introduction

## About 花

**hana** is a dynamic X window manager written in Zig, focused in **modularity**, **flexibility**, and **user-friendliness**. \
It includes both tiling and floating window management sub-systems, as well as an integrated status bar.

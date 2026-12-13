---
repo: "OceanSt0ne/mango-termux"
name: "mango-termux"
description: "Port mangowm for termux"
readmeQualityOk: true
url: "https://github.com/OceanSt0ne/mango-termux"
language: "C"
languages: ["C"]
languagePcts: [88]
stars: 8
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-11-10T04:29:47Z"
lastCommitAt: "2026-12-13T19:23:21Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 47
maintainers: ["OceanSt0ne", "GeneralKaos666"]
openGraphImageUrl: "https://opengraph.githubassets.com/90ab472adbd3db089f20ad9528ac9fd3c4eaaf9100ef6c40d59fd8bebb3bf333/OceanSt0ne/mango-termux"
---

[English](https://github.com/OceanSt0ne/mango-termux/blob/HEAD/README.md) | [Русский](https://github.com/OceanSt0ne/mango-termux/blob/HEAD/README_ru.md)

# Mango Wayland Compositor for Termux

> Native Termux/Android port of [mango](https://github.com/mangowm/mango) 0.19.11, running inside Termux:X11 without PRoot. Qualcomm Adreno only.
> The session uses a private KGSL Mesa stack (Turnip + Zink on Adreno); back up your data before installing.

## Table of Contents

- [1. Overview](#1-overview)
- [2. Install](#2-install)
- [3. Launch and Update](#3-launch-and-update)
- [4. Rendering and GPU](#4-rendering-and-gpu)
- [5. Native Noctalia](#5-native-noctalia)
- [6. Configuration](#6-configuration)
- [7. Troubleshooting](#7-troubleshooting)
- [8. Showcase](#8-showcase)
- [9. Documentation](#9-documentation)
- [10. Contributors](#10-contributors)

## 1. Overview

Mango is a Wayland compositor. This repository is its native Termux/Android port, based on wlroots 0.20. It is a regular Termux program, not a PRoot wrapper.

Architecture:

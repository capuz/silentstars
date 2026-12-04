---
repo: "OceanSt0ne/mango-termux"
name: "mango-termux"
description: "Port mangowm for termux"
readmeQualityOk: true
url: "https://github.com/OceanSt0ne/mango-termux"
language: "C"
languages: ["C"]
languagePcts: [87]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-11-10T04:29:47Z"
lastCommitAt: "2026-12-04T04:43:52Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 44
maintainers: ["OceanSt0ne"]
openGraphImageUrl: "https://opengraph.githubassets.com/7911ca7f28314659e3a066d7779e96695bc522f740dcda58d871df1dda1d0a3c/OceanSt0ne/mango-termux"
---

[English](https://github.com/OceanSt0ne/mango-termux/blob/HEAD/README.md) | [Русский](https://github.com/OceanSt0ne/mango-termux/blob/HEAD/README_ru.md)

# Mango Wayland Compositor for Termux

> Native Termux/Android port of [mango](https://github.com/mangowm/mango) 0.18.5, running inside Termux:X11 without PRoot. Qualcomm Adreno only.
> The session uses a private KGSL Mesa `.deb` stack: use at your own risk and back up your data first.

## Table of Contents

- [1. Overview](#1-overview)
- [2. Requirements](#2-requirements)
- [3. Build](#3-build)
- [4. Quick Start](#4-quick-start)
- [5. Launcher and Environment](#5-launcher-and-environment)
- [6. Configuration](#6-configuration)
- [7. Rendering and GPU](#7-rendering-and-gpu)
- [8. Native Noctalia](#8-native-noctalia)
- [9. Integrations and Helper Scripts](#9-integrations-and-helper-scripts)
- [10. Troubleshooting](#10-troubleshooting)
- [11. Documentation](#11-documentation)

## 1. Overview

Mango is a Wayland compositor. This repository is its native Termux/Android port, based on wlroots 0.20. It is a regular Termux program, not a PRoot wrapper.

Architecture:

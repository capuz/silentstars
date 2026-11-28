---
repo: "SeanHeuc/Civ-Autoloader"
name: "Civ-Autoloader"
description: "Fully automatic Civ VII autoloader for Switch 2: one-time save install, then Load Game boots kaiHEN"
readmeQualityOk: true
url: "https://github.com/SeanHeuc/Civ-Autoloader"
language: "C"
languages: ["C", "JavaScript"]
languagePcts: [53, 27]
topics: ["autoloader", "civ7", "esp32-s3", "homebrew", "kaihen", "switch-2"]
stars: 49
forks: 8
openIssues: 1
closedIssues: 3
watchers: 2
contributors: 1
recentReleases: 2
createdAt: "2026-11-15T14:46:07Z"
lastCommitAt: "2026-11-28T12:07:59Z"
lastReleaseAt: "2026-11-28T11:58:41Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 38
maintainers: ["SeanHeuc"]
openGraphImageUrl: "https://opengraph.githubassets.com/fc0c67d4f67acd62fd013c65816910c1b32cfeaf86a1ea67ee4f4e8216f63ab3/SeanHeuc/Civ-Autoloader"
---

# Civ-Autoloader

[English](https://github.com/SeanHeuc/Civ-Autoloader/blob/HEAD/README.md) | [简体中文](https://github.com/SeanHeuc/Civ-Autoloader/blob/HEAD/README.zh-CN.md) | [Developer guide](https://github.com/SeanHeuc/Civ-Autoloader/blob/HEAD/readme_dev.md)

Autoloader for **Civilization VII** on Switch 2. A host joins the game's
local-wireless (LDN) lobby and installs one save. On the next **Load Game**,
that save boots kaiHEN automatically.

```text
Stage 1 — install (one time)
  ESP32 board / Switch 1 NRO / Linux
    -> LDN lobby -> chat payload -> userland exploit
    -> UDP :9027 -> save template + installer
    -> overwrites the save

Stage 2 — autoload (once per boot)
  Civ VII -> Load Game -> userland -> FS exploit
    -> prepare kaiHEN -> boot kaiHEN
    -> hold R on a Switch 1 or Switch 2 game to open hbmenu
```

## Status

| Entry | Host | Status |
|---|---|---|
| **ESP32-S3** | fully offline board | **tested** — full auto, offline, Switch 2 23.0.1 |
| **Switch 1 NRO** | second console | **tested** — 1.1 beta, Switch 2 23.0.1 |
| **Linux PC** | Linux + Wi-Fi radio | builds; not tested on hardware yet |

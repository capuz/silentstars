---
repo: "sergey08/snapmaker-u1-card"
name: "snapmaker-u1-card"
description: "Custom Home Assistant dashboard card for Snapmaker U1 with print monitoring, four toolheads, Spoolman integration and energy tracking."
readmeQualityOk: true
url: "https://github.com/sergey08/snapmaker-u1-card"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["3d-printing", "custom-card", "hacs", "home-assistant", "lovelace", "snapmaker"]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-27T16:39:13Z"
lastCommitAt: "2026-12-22T12:59:27Z"
lastReleaseAt: "2026-11-03T11:34:45Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 53
maintainers: ["sergey08"]
openGraphImageUrl: "https://opengraph.githubassets.com/ae35a9ab7795b1343e0122641dd5b978b90297d6c517e42a22d6535a4bc01ace/sergey08/snapmaker-u1-card"
---

# Snapmaker U1 Card

[English](#english) · [Español](#español)

# English

A Home Assistant dashboard card for the Snapmaker U1: monitor printing, four toolheads, filament, cameras and energy, and use compatible printer controls from one card.

## Latest release: v0.3.1

**New card: Snapmaker U1 Mini Card, a compact second card in the same plugin (v0.3.0, refined in v0.3.1)!** Add **Snapmaker U1 Mini Card** (`custom:snapmaker-u1-mini-card`) from the card picker for summary dashboards and reuse the same entity configuration, visual editor and seven languages as the main card. It shows the reduced printer photo with the four spools in their real colours (empty slots empty, the spool printing blinking), status shown once, progress percentage, estimated finish and remaining time, bed/hotend temperatures in full, the four spools with colour, material and grams, and Pause/Resume + Stop with confirmation. The power button sits at the top like on the main card and is optional — not everyone has a smart plug: it only appears when a switch is configured or unambiguously auto-detected, and you can hide it in the editor (**Show power on/off button**) or with YAML `show_power_button: false`.

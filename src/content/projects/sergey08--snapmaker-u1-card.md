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
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-10-27T16:39:13Z"
lastCommitAt: "2026-12-27T18:26:16Z"
lastReleaseAt: "2026-11-03T11:34:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 45
maintainers: ["sergey08"]
openGraphImageUrl: "https://opengraph.githubassets.com/ae35a9ab7795b1343e0122641dd5b978b90297d6c517e42a22d6535a4bc01ace/sergey08/snapmaker-u1-card"
---

# Snapmaker U1 Card

[English](#english) · [Español](#español)

# English

A Home Assistant dashboard card for the Snapmaker U1: monitor printing, four toolheads, filament, cameras and energy, and use compatible printer controls from one card.

## Latest release: v0.3.5

**Native filament data without Spoolman!** The card now also auto-detects native `sensor.*_e0_filament_info` … `e3` entities — RGBA colour normalised to RGB, material from `type`, brand from `vendor`, subtype and official-spool flag — with `binary_sensor.*_e0_filament` … `e3` presence, even when their prefixes differ. Loaded spools show their colour and material in the dynamic photo, classic diagram and Mini Card, removing filament marks the slot empty, and unknown remaining grams are omitted rather than invented. Configured entities, Spoolman and the Lava fallback keep priority, and several printers are never guessed. See [v0.3.5 release notes](https://github.com/sergey08/snapmaker-u1-card/blob/HEAD/docs/releases/v0.3.5.md) and [GitHub Releases](https://github.com/sergey08/snapmaker-u1-card/releases).

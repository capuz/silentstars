---
repo: "bloodf/kobracontrol"
name: "kobracontrol"
description: "Anycubic Kobra X control for OrcaSlicer: direct LAN printing via a printer agent, Device tab, ACE filament slots, camera, files and Spoolman"
readmeQualityOk: true
url: "https://github.com/bloodf/kobracontrol"
language: "Python"
languages: ["Python"]
languagePcts: [61]
topics: ["3d-printing", "ace", "anycubic", "kobra", "kobra-x", "mqtt", "orcaslicer", "orcaslicer-plugin", "python", "spoolman"]
stars: 13
forks: 3
openIssues: 3
closedIssues: 8
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-11-14T00:21:51Z"
lastCommitAt: "2026-12-18T05:23:42Z"
lastReleaseAt: "2026-11-19T02:54:01Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 94
undervaluedScore: 54
maintainers: ["bloodf", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/dc3091ce592913a5f36c214cbb8e0ebc3cdad985b2676787bd33fc627c663c4f/bloodf/kobracontrol"
fundingLinks: ["GITHUB:https://github.com/bloodf"]
---

## ✨ What it does

Kobra Control (`kobracontrol`) is an OrcaSlicer 2.5 plugin for Anycubic printers with a LAN mode: the Kobra X, and (experimental) the Kobra 3, Kobra 3 V2, Kobra 3 Max, Kobra S1, Kobra S1 Max and Kobra 4. It talks to the printer directly on your local network, and OrcaSlicer's own Print and Send reach the printer through it with no OrcaSlicer setting to change: Kobra Control opens its own print setup window and starts the print. OrcaSlicer's printer agent mode is optional and best left off: with it off, OrcaSlicer's Device tab shows the whole Kobra Control page. It also adds a **Kobra Control** tab with a dashboard, the camera, the ACE filament slots, the printer's files and Spoolman. It needs no cloud account and no extra Python packages; an opt-in Anycubic Cloud connection covers printers without a LAN mode.

## 📦 Install

Kobra Control is listed on Orca Cloud: open [its page](https://cloud.orcaslicer.com/p/59c786285255) and subscribe. Subscribing downloads it but does not turn it on. Then, in OrcaSlicer:

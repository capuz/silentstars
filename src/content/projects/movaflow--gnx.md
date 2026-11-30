---
repo: "MovaFlow/GNX"
name: "GNX"
description: "GNX - JSON mod loader for Goblin Nest. Add custom classes and cells without recompiling."
readmeQualityOk: true
url: "https://github.com/MovaFlow/GNX"
language: "Python"
languages: ["Python"]
languagePcts: [91]
stars: 5
forks: 3
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-06-22T12:48:22Z"
lastCommitAt: "2026-11-30T15:15:55Z"
lastReleaseAt: "2026-11-30T10:04:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 56
maintainers: ["MovaFlow"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1276948036/f6476324-bd20-4dd9-9cfe-553a793cfe18"
---

# GNX  - Goblin Nest Extender

> **Game version:** 1.40

GNX is a mod layer patched into `data.win` that lets you add custom content via JSON files: captive classes, dungeon cells, quest chains, raid encounters, boss mechanics, tool menus, and more. No GameMaker, no recompilation  - drop a folder into `GNX_mods/` and run.

---

## Features

**Classes & Sprites**  - custom captive classes with full sprite support: standard, big, and tent cell clothing layers, naked body layer overrides, goblin sprite overrides, patrol and ogre-touch sprites, unit icons, and special-class rendering. Hash-based ID auto-assignment means modders never pick IDs manually.

**Cells**  - custom dungeon cells with three sprite dispatch modes (`base+class` for clothing layers, `fixed` for cell-controlled sprites, `class_map` for per-class sprite dispatch), physical properties, class restrictions, birth mappings, and build-menu integration across all 8 categories. Multi-monster cells (2+ goblins per cell with per-slot species, offsets, and sprite overrides), locked cells gated behind quest rewards, and `by_class`/`by_mon_type` sprite overrides for fixed-mode cells.

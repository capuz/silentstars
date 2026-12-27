---
repo: "zees-games/fc-weapons"
name: "fc-weapons"
description: "Weapon pack for Fatal Contact: weapon definitions (stats, ammunition, reloads, view and aim holds), CC0-based 3D models, sounds and the runtime that draws and fires them in first and third person. Slots from melee to thrown; every stat is tunable in cfg. Requires dot-weapon."
readmeQualityOk: true
url: "https://github.com/zees-games/fc-weapons"
homepage: "https://zeesgames.com"
language: "GDScript"
languages: ["GDScript", "Python"]
languagePcts: [77, 22]
topics: ["game", "game-dev", "game-development", "game-server", "gamedev", "games", "godot", "godot-4", "godot-addon", "godot-engine"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-27T07:59:47Z"
lastCommitAt: "2026-12-27T07:44:52Z"
lastReleaseAt: "2026-11-23T09:17:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 60
maintainers: ["gamemann"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1435424986/efa088d9-a418-4973-ad87-4d76a0ad8700"
---

Twenty-seven weapons for [Fatal Contact](https://github.com/zees-games/game-fatal-contact) (FC), from a knife and four sidearms to a minigun, a rail rifle and five kinds of grenade. Each has its own 3D model, sounds and a tuned profile, and every number below is a default read straight from the pack's data that a game or server can change without touching the pack.

### In GameSpice and Fatal Contact

- **[GameSpice](https://gamespice.net)**: the pack is published to the Workshop as `gamemann/fc-weapons`. Fatal Contact servers load it through the pack overlay, so players get it with the server and there is nothing to install. Other games and servers add it to their pack list to get the same weapons.
- **Fatal Contact:** FC requires this pack and loads it by default. Its weapons fill the melee, sidearm, primary, heavy and thrown slots, and server owners retune them in `cfg/addons/fc_weapons/weapon/<id>.yml`.
- **Your own Godot game:** link or copy `addons/fc_weapons` beside gs-weapon and use the code in [Using it](#using-it).

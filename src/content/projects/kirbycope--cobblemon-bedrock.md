---
repo: "kirbycope/cobblemon-bedrock"
name: "cobblemon-bedrock"
description: "An open-source Pokémon mod ported to Minecraft Bedrock Edition."
readmeQualityOk: true
url: "https://github.com/kirbycope/cobblemon-bedrock"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [52, 48]
stars: 25
forks: 9
openIssues: 0
closedIssues: 34
watchers: 3
contributors: 2
recentReleases: 10
createdAt: "2023-12-19T01:14:26Z"
lastCommitAt: "2026-12-01T23:54:59Z"
lastReleaseAt: "2026-10-17T20:23:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 71
maintainers: ["kirbycope"]
openGraphImageUrl: "https://opengraph.githubassets.com/01f1fa61f2a38c05817a7594ac6582aa49fb7ad493d3de623aa19dfca12f460d/kirbycope/cobblemon-bedrock"
---

# cobblemon-bedrock
An open-source Pokémon mod ported to Minecraft Bedrock Edition.

## Installation
1. Download [cobblemon-bedrock.mcaddon](https://github.com/kirbycope/cobblemon-bedrock/releases/latest/download/cobblemon-bedrock.mcaddon) from the latest release
1. Double-click the file; Minecraft imports both packs
1. In a world's settings, turn on the Cobblemon behavior pack (it brings the resource pack with it) and load the world

Each pack's description ends with its version ("Cobblemon Behavior Pack 1.0.541"), so an older copy can be told from
the new one in the import and pack lists; delete the old ones under Settings, Storage before importing an update.

No experiments are needed: the scripts use the stable `@minecraft/server` 2.6.0 and `@minecraft/server-ui` 2.0.0,
and the packs load on a world with none turned on. The battle music is not in the add-on (it is the games' own
tracks, fetched by `tools/fetch_battle_music.py` for a local build), so battles are silent unless you build it yourself;
the release's sound definitions leave the battle music out with it, so a new world opens without content log errors.

---
repo: "SaltySnail/Sumo-BeamMP"
name: "Sumo-BeamMP"
description: "Sumo gamemode from GTA V in BeamMP."
readmeQualityOk: true
url: "https://github.com/SaltySnail/Sumo-BeamMP"
language: "Python"
languages: ["Python", "Lua"]
languagePcts: [53, 25]
stars: 7
forks: 6
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2024-01-22T13:19:40Z"
lastCommitAt: "2026-12-29T17:37:08Z"
lastReleaseAt: "2025-07-19T14:03:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 100
undervaluedScore: 89
maintainers: ["SaltySnail"]
openGraphImageUrl: "https://opengraph.githubassets.com/dfdc83e626f55abc68c8964f70151b78363fbf7264062e8495ae6296a5d2da07/SaltySnail/Sumo-BeamMP"
---

# Sumo-BeamMP
Sumo gamemode from GTA V in BeamMP. This can be played on any level.

The gamemode teleports you to the arena. Once there you will see a glowing blue dome, which is the safe zone. Whenever the circle at the top of your screen is full (30 to 90 seconds, depending on the arena) all cars outside the safe zone will explode. If you fall off the arena you will also explode. Last car alive wins!

## Installing on a server
  - Put **every** zip from the release's `Client` folder in the server's `Resources/Client` folder. If one is missing, some arenas have no models.
  - Put the `Server/Sumo` folder in `Resources/Server`.
  - Add your player name to `admins` in `Resources/Server/Sumo/Data/settings.json`. The other settings are in there too.

When updating, keep the files in `Data` that you changed on the server. See the [release notes](https://github.com/SaltySnail/Sumo-BeamMP/blob/HEAD/docs/release-notes.md).

To build the zips yourself, run `python tools/build_packs.py`. They end up in `export/Client`.

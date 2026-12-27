---
repo: "franciscoclou/shadowfight2-vita"
name: "shadowfight2-vita"
description: "Loader port of Shadow Fight 2 (Android, 1.9.38) to the PS Vita. Contains no game code or data; you supply your own APK."
readmeQualityOk: true
url: "https://github.com/franciscoclou/shadowfight2-vita"
language: "C"
languages: ["C"]
languagePcts: [87]
stars: 5
forks: 0
openIssues: 3
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-01T12:39:20Z"
lastCommitAt: "2026-12-27T15:24:01Z"
lastReleaseAt: "2026-12-27T15:27:39Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 41
maintainers: ["franciscoclou"]
openGraphImageUrl: "https://opengraph.githubassets.com/32a67478d72571d928ef9dbfb2de2ce76cf5ddc665a5ae3f3ae4b40a06b425fa/franciscoclou/shadowfight2-vita"
---

# Shadow Fight 2 for PS Vita

An unofficial port of *Shadow Fight 2* 1.9.38 (Nekki) to the PlayStation Vita.

This isn't a remake. The game's original ARM code runs unmodified on the Vita,
and this project supplies everything underneath it: a loader for the game's
executable and a replacement for the Android runtime it was built on. You
provide the game from your own copy of the APK. Nothing in this repository or
its releases will run without it.

- The full single-player game, including every act and its content packs.
- Physical controls in fights, with the on-screen buttons still available.
- The intro and story videos.
- Offline only. Pop-ups for offers, ads, Facebook and news are removed.
- An optional cheats panel in the shop. It's on by default.

## Controls

| Button | In a fight |
|---|---|
| Cross | Kick |
| Circle | Punch |
| Square | Ranged weapon |
| Triangle | Magic |
| Left stick or d-pad | Move, jump, crouch |
| L / R | Dash left / right |
| Start | Pause |
| Select | Show or hide the touch controls |

Menus, the map and the shop use the touchscreen. That also means a PlayStation
TV can't get through the menus, so it isn't supported.

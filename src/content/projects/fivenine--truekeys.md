---
repo: "FiveNine/truekeys"
name: "truekeys"
description: "Native keyboard & mouse controls: keys send the game's own actions, with keycap prompts"
readmeQualityOk: true
url: "https://github.com/FiveNine/truekeys"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
stars: 112
forks: 21
openIssues: 23
closedIssues: 68
watchers: 1
contributors: 13
recentReleases: 10
createdAt: "2026-12-06T22:05:46Z"
lastCommitAt: "2026-12-15T23:42:29Z"
lastReleaseAt: "2026-12-09T16:58:42Z"
status: "newborn"
tags: ["needs_contributors", "release_machine"]
healthScore: 94
undervaluedScore: 35
maintainers: ["FiveNine", "Mikurosama", "LightEastDS"]
openGraphImageUrl: "https://opengraph.githubassets.com/1b2e377e2ef3ef2871f33bf7b876ad05183ad234a281bd40b6c50edab5489246/FiveNine/truekeys"
discussionCount: 6
---

# truekeys

Native keyboard & mouse controls for one console build of a game that PC hosts can run.

## Install

1. Download from [Releases](https://github.com/FiveNine/truekeys/releases):
   - **Windows:** `truekeys-<version>-windows.zip`. **Extract all of it** to a folder (right-click →
     *Extract All…*): the installer needs `truekeys.dll` next to it, and running it from inside the
     zip doesn't bring that along.
   - **Linux:** `truekeys-installer` (one file; make it executable first: right-click → Properties →
     *Allow executing*, or `chmod +x truekeys-installer`).
2. Run the installer, press **Browse…** and pick the game folder (the one with the game's `.exe`). It checks
   that the game is the [supported build](#supported-build).
3. Press **Install**.
4. Start the game with your host the way you always do. truekeys is on for the whole session; to play
   without it, uninstall it (or start the game without it).

---
repo: "valentin-marquez/lata"
name: "lata"
description: "Project Zomboid launcher. Keep B41 and B42 side by side, each with its own mods and saves."
readmeQualityOk: true
url: "https://github.com/valentin-marquez/lata"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["project-zomboid", "gpui", "launcher", "rust"]
stars: 17
forks: 2
openIssues: 4
closedIssues: 40
watchers: 1
contributors: 3
recentReleases: 7
createdAt: "2024-05-01T22:20:47Z"
lastCommitAt: "2026-12-27T07:43:27Z"
lastReleaseAt: "2026-11-27T18:56:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 73
maintainers: ["valentin-marquez", "IgnacioxEXEcute", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/794758558/62f5e4dc-0296-4104-a578-86cae30c2ede"
---

Keep several Project Zomboid installs side by side, each with its own game version, mods and saves.

> Early pre-release. Expect rough edges, and tell us about them on [Discord](https://discord.gg/jeGPaMkDbU).

The game and Workshop mods come straight from Steam, no SteamCMD needed.

## What it does

- Several installs side by side, each on the game version you pick: Build 41, Build 42, or an
  older release for when an update breaks your save or your mods.
- Bring in the game you already play through Steam, worlds and mods included.
- A Workshop tab inside lata: search mods, filter them by build and category, and install them
  into an instance.
- Mods per instance: turn them on or off, set the load order, update the ones you check, and roll
  one back when its newest version breaks your save.
- Workshop mods and whole collections installed from a link, with the
  [lata link](https://github.com/valentin-marquez/lata/blob/HEAD/extension) browser extension.
- Java mods, with ZombieBuddy.
- Share an instance as a `.lata` pack: your friends get the same mods, settings and game version.
  The format is in [docs/pack.md](https://github.com/valentin-marquez/lata/blob/HEAD/docs/pack.md).

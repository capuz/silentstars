---
repo: "st1ng/nbtevo-carplay-advanced"
name: "nbtevo-carplay-advanced"
description: "CarPlay Advanced Settings for the BMW / MINI NBT Evo head unit: full-screen CarPlay, iDrive knob and touchpad, turn-by-turn in the cluster and HUD"
readmeQualityOk: true
url: "https://github.com/st1ng/nbtevo-carplay-advanced"
language: "Python"
languages: ["Python", "C++"]
languagePcts: [39, 37]
topics: ["bmw", "carplay", "head-up-display", "idrive", "mini", "nbt-evo", "apple-carplay", "hud", "qnx", "nbtevo"]
stars: 309
forks: 39
openIssues: 70
closedIssues: 12
watchers: 11
contributors: 5
recentReleases: 10
createdAt: "2026-11-13T17:24:25Z"
lastCommitAt: "2026-12-21T19:45:19Z"
lastReleaseAt: "2026-12-12T11:49:53Z"
status: "newborn"
tags: ["needs_contributors", "release_machine"]
healthScore: 76
undervaluedScore: 24
maintainers: ["st1ng", "FreZZZeR", "michalkulesza"]
openGraphImageUrl: "https://opengraph.githubassets.com/4333c5e721648adc9412bdf697aaa3c908b249e750fff3162c9d7721f776eca3/st1ng/nbtevo-carplay-advanced"
---

# nbtevo-carplay-advanced

> **Caution**
>
> ## To those who installed the turn-by-turn only (`--hud`) mode: please update to [2.0.0-rc.1](https://github.com/st1ng/nbtevo-carplay-advanced/releases/tag/v2.0.0-rc.1)
>
> Before 2.0.0-rc.1 the turn-by-turn only install had **no bootloop guard**: if the head unit failed to start again and again,
> nothing switched our part off. 2.0.0-rc.1 adds it: after 3 failed starts in a row it stops loading everything of ours
> (safe mode) until you run the installer again.
>
> Download `nbtevo-carplay-advanced.zip` from the [2.0.0-rc.1 release](https://github.com/st1ng/nbtevo-carplay-advanced/releases/tag/v2.0.0-rc.1),
> unpack it and run, with the computer on the car's ENET cable:
>
> ```bash
> ./carplay-advanced.sh install --hud
> ```
>
> Your settings are kept.

Apple CarPlay add-ons for the BMW / MINI **NBT Evo** head unit (iDrive 5 and iDrive 6): a **CarPlay Advanced Settings** menu in
Media/Radio, and the iPhone's **turn-by-turn directions in the cluster and the head-up display**.

---
repo: "endercodezz/P3P3DS"
name: "P3P3DS"
description: "Persona 3 Portable port for New Nintendo 3DS"
readmeQualityOk: true
url: "https://github.com/endercodezz/P3P3DS"
language: "C++"
languages: ["C++"]
languagePcts: [83]
topics: ["3ds", "3ds-homebrew", "psp", "psp-homebrew", "reverse-engineering", "nintendo", "atlus", "sega", "persona", "homebrew"]
stars: 75
forks: 6
openIssues: 21
closedIssues: 90
watchers: 12
contributors: 2
recentReleases: 10
createdAt: "2026-09-25T16:08:04Z"
lastCommitAt: "2026-12-12T21:28:30Z"
lastReleaseAt: "2026-10-09T22:37:58Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "under_pressure"]
healthScore: 96
undervaluedScore: 37
maintainers: ["endercodezz", "github-actions[bot]", "jaidynemma"]
openGraphImageUrl: "https://opengraph.githubassets.com/561d777284a3e913e3fe46bfae573a7b619e1ab152593b6b45c47166d19e8e3f/endercodezz/P3P3DS"
---

# P3P3DS

**P3P3DS** runs *Shin Megami Tensei: Persona 3 Portable* (`ULUS-10512`, North American release) natively on the **New Nintendo 3DS / New 3DS XL / New 2DS XL**. The game's code is statically recompiled to C++ and runs on a small PSP kernel layer; it is not a general PSP emulator.

## Status: playable, early

- **New 3DS** (maintainer's New 2DS XL, 0.4.0): **30 fps with sound** in the field, during a Persona summon and in the first battle (the game's own target), 99-100 % of real time; one drop to 29 fps was seen in battle. Played through the first days and the first battle; later parts are mostly untested. Saving and loading work. No opening movie yet.
- **PC development runner**: boots through the logos, the opening movie (black frames, with its sound), the title screen with audio and, with scripted input, New Game, name entry, the first night in the dorm and the walk to school. Runs are bit-for-bit deterministic.

### Known issues

All issues are tracked on [GitHub Issues](https://github.com/endercodezz/P3P3DS/issues).

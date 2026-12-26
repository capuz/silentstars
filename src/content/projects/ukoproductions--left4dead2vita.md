---
repo: "ukoproductions/Left4Dead2Vita"
name: "Left4Dead2Vita"
description: "A native port of Left 4 Dead 2 to the Vita"
readmeQualityOk: true
url: "https://github.com/ukoproductions/Left4Dead2Vita"
language: "C++"
languages: ["C++"]
languagePcts: [99]
stars: 18
forks: 0
openIssues: 5
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-12-25T19:28:50Z"
lastCommitAt: "2026-12-26T23:45:31Z"
lastReleaseAt: "2026-12-26T23:45:51Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 31
maintainers: ["ukoproductions"]
openGraphImageUrl: "https://opengraph.githubassets.com/bb14c310f8146fef91bd00e49c89b75ba41464a327f935cd42ddedb6ff0c576f/ukoproductions/Left4Dead2Vita"
---

# Left 4 Dead 2 Vita

A native PlayStation Vita port for Left 4 Dead 2. **You need your own copy of the game** (Steam, PC) and a Vita that runs homebrew.

It is built with VitaSDK and vitaGL, in its own code, and reads the data of your own copy of the game:
- the campaigns from the main menu, chapter by chapter, with the game's director, scripts and finales;
- the survivors, played alone with bots or together with up to three others, over the internet or in the same room;
- the common infected and all eight special infected, weapons, items, hints, speech, sound and music;
- the other modes start as well; in Versus and Scavenge the infected stay computer-controlled.

`CHANGELOG.md` and `KNOWN_ISSUES.md` give the current state. 1.0.0 and 1.0.2 have run on real Vitas; much of the game was only looked at closely on a PC, in the Vita3K emulator.
In Vita3K, choose the Vulkan renderer: with OpenGL it crashes and draws stray triangles.

Nothing of the game's is included, and nothing of it must ever be committed: no maps, models, sounds or pictures. The converter reads them from
your own copy, and makes the app's icon and start screen from it too.

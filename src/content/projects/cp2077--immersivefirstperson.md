---
repo: "cp2077/ImmersiveFirstPerson"
name: "ImmersiveFirstPerson"
description: "FreeLook and Immersive First-Person view for Cyberpunk 2077."
readmeQualityOk: true
url: "https://github.com/cp2077/ImmersiveFirstPerson"
language: "Lua"
languages: ["Lua"]
languagePcts: [74]
stars: 9
forks: 4
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2021-05-20T11:47:01Z"
lastCommitAt: "2026-12-22T12:56:12Z"
lastReleaseAt: "2026-10-25T14:28:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 63
undervaluedScore: 55
maintainers: ["bbonvi"]
openGraphImageUrl: "https://opengraph.githubassets.com/50db6c2088ad2855886f45747e5fc7fe91fe818db2a84599abed0479dd2b6bd3/cp2077/ImmersiveFirstPerson"
---

# Immersive First Person

Immersive First Person adds a first-person body view, FreeLook, and optional adjustable height for V in Cyberpunk 2077.

Body correction applies while looking down with empty hands. FreeLook also works with a weapon equipped. Both yield to vehicles, workspots, scripted cameras, and forced animations. Height stays active during combat, ADS, scanner use, dialogue, and swimming; it returns to normal for vehicles, workspots, traversal, takedowns, body carrying, knockdowns, and camera-controlled scenes. FOV stays unchanged.

## Install

Supports **Cyberpunk 2077 2.51**.

1. Install Cyber Engine Tweaks and redscript.
2. Install **Immersive First Person** into the Cyberpunk 2077 directory containing the `bin` folder.

The main download provides the body view, FreeLook, and NPC look-at.

### Height (optional)

1. Install RED4ext.
2. Install **Immersive First Person - Height** from the same release.

Mods replacing `player_base.animgraph` conflict with height support. IFP disables height adjustment if compatibility checks fail; the other features remain available. After an unsupported game update, remove the Height download until a compatible build is available.

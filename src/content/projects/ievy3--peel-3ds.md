---
repo: "ievy3/Peel-3DS"
name: "Peel-3DS"
description: "A standalone, dual-screen Nintendo 3DS emulator with a core and graphics driver tuned for the RG DS Plus."
readmeQualityOk: true
url: "https://github.com/ievy3/Peel-3DS"
language: "C++"
languages: ["C++", "C"]
languagePcts: [58, 22]
topics: ["bananaos", "emulator", "handheld", "nintendo-3ds", "opengl-es"]
stars: 11
forks: 1
openIssues: 3
closedIssues: 16
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-10T16:48:46Z"
lastCommitAt: "2026-12-15T17:02:48Z"
lastReleaseAt: "2026-12-15T11:44:24Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 77
undervaluedScore: 53
maintainers: ["ievy3", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1491586661/d0160fc0-0a62-4309-abad-8394e2e7bd2a"
---

## New in v0.2.0

- **Make the controls fit each game.** Open **X → Controls → Button mapping**. Highlight the row and press **Y** to choose **This game** or **All games**. Swap the D-pad and left stick, reassign buttons or copy a layout. Press **START** to apply or **B** to cancel.
- **Rename games in the library.** Press **F → Down → Rename game**. Peel changes the display name and keeps the original files and saves in place.
- **Save and load shortcuts.** Peel reads the current button state after **F + R1** or **F + L1** so a missed release no longer blocks input.
- **Menus and audio.** Long titles get more room. Rapid navigation blends adjacent sounds. To replay the quick guide, open **System**, press **SELECT** for Credits, then **X**.
- **Fewer first-visit stalls.** Both r29 cores reuse compiled vertex shaders. The bundled driver speeds up cache lookups and writes. Keep your existing shader cache.

## R2 tilt in v0.1.10

Turn **R2 tilt** on or off in the pause menu and resume playing. Hold **R2** and move the left stick to tilt. Release R2 to return to level. On v0.1.9, changes made during play required a restart.

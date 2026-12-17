---
repo: "Tselovanskyi/Uncurser"
name: "Uncurser"
description: "Uncurser for your 3d printer"
readmeQualityOk: true
url: "https://github.com/Tselovanskyi/Uncurser"
homepage: "https://uncurse.io"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["3d", "3d-printing", "creality", "creality-k2-plus", "creality-print", "creality3d", "fluidd", "klipper", "klipper-configuration", "orca"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 10
createdAt: "2026-10-01T20:08:50Z"
lastCommitAt: "2026-12-17T22:56:49Z"
lastReleaseAt: "2026-10-28T21:39:56Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 74
undervaluedScore: 42
maintainers: ["Tselovanskyi"]
openGraphImageUrl: "https://opengraph.githubassets.com/2520d71bac3d17a38ddedd6da72b773adfb67d58c22e9dc18bf66f2774eb3d73/Tselovanskyi/Uncurser"
---

# [Download UNCURSER](https://github.com/Tselovanskyi/Uncurser/releases/latest)  

### Portable Windows app for ~~uncursing~~ improving your K2+ printer firmware.
You might need to enable Root access on your printer.

Currently supports Creality K2 Plus firmware 1.1.6.4, 1.1.7.0, and 1.1.8.0. Tested only with the latest Orca.
> **Tip**
>
>Erase "G-code thumbnails" field in Orca's printer settings so the printer firmware can reach the values needed for Adaptive Bed Mesh, otherwise they're burried too deep in generated G-Code behind the thumbnail code.

> **Caution**
>
> It has not been extensively tested yet. Use it at your own risk!

1. Automatically find or add your printer manually.
2. Connect to it.
3. Select mods you want to use.
4. Apply while the printer is idle.
5. Once the message shows succesfull write - power cycle the printer to finish applying (like actually power cycle it physically, not through fluidd, don't skip this step, it's important).

> **Tip**
>
>All mods are reversible.
>Original backups are automatically created directly on the printer on first apply. Turn a mod off to undo it, or use **Restore original** to restore everything to pre-uncurser state.

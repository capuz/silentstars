---
repo: "gminustwo/otherm-recomp"
name: "otherm-recomp"
description: "Metroid: Other M (Wii) statically recompiled to run natively on PC and Steam Deck. Bring your own disc image."
readmeQualityOk: true
url: "https://github.com/gminustwo/otherm-recomp"
language: "C++"
languages: ["C++", "C#"]
languagePcts: [67, 25]
stars: 108
forks: 3
openIssues: 14
closedIssues: 22
watchers: 2
contributors: 4
recentReleases: 3
createdAt: "2026-11-24T04:09:52Z"
lastCommitAt: "2026-12-02T09:30:36Z"
lastReleaseAt: "2026-12-01T05:57:29Z"
status: "newborn"
tags: ["solo_builder", "funded"]
healthScore: 92
undervaluedScore: 33
maintainers: ["rengar-91948", "Xarishark", "DavelXIII"]
openGraphImageUrl: "https://opengraph.githubassets.com/8254d20fc64d005d5537e3fe196660e24c7433a6e869159d3b8240456638be18/gminustwo/otherm-recomp"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/rengar"]
---

# Other M Recompiled

A native PC port of **Metroid: Other M** (Wii, 2010), made by statically recompiling the game's PowerPC code
(`main.dol` and `game.rel`) to C++ with its own recompiler and runtime. There is no emulator, interpreter or JIT at
runtime: the game's own code runs natively, with the Wii's graphics, sound and controllers replaced by PC ones.

**No game data is included**: you need your own disc image of the USA release (`R3OE01`, revision 1). The downloads
contain the game's code in recompiled form, none of its data; the game's files are read from your disc image.

Downloads for Windows (a zip), Linux / the Steam Deck (an AppImage), Android (an APK) and Macs with Apple
silicon (an app) are on the
[Releases](https://github.com/gminustwo/otherm-recomp/releases) page; the game offers new versions itself and installs
them in place.

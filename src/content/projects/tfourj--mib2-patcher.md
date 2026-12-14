---
repo: "tfourj/MIB2-Patcher"
name: "MIB2-Patcher"
description: "MIB2 Patching tools"
readmeQualityOk: true
url: "https://github.com/tfourj/MIB2-Patcher"
language: "Java"
languages: ["Java", "Shell"]
languagePcts: [43, 35]
stars: 13
forks: 1
openIssues: 2
closedIssues: 1
watchers: 3
contributors: 1
recentReleases: 7
createdAt: "2026-10-27T18:39:40Z"
lastCommitAt: "2026-12-14T19:50:17Z"
lastReleaseAt: "2026-12-14T19:20:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 45
maintainers: ["tfourj"]
openGraphImageUrl: "https://opengraph.githubassets.com/800b2d4ac7ee3e4ffba1f1af8b7fb63a4c37ea8f467baef3aff1c5d072ace5b5/tfourj/MIB2-Patcher"
---

# MIB2-Patcher

Mods for the Audi MHI2 MMI, in one jar with a settings menu in the MMI: **SETUP MMI → MIB2-Patcher**, or the MIB2-Patcher soft key at the bottom right of MENU.
Each module can be turned on and off there, without reinstalling. M.I.B. or SSH is only needed for the first install; later versions install from the menu with any SD card or USB stick.

| Firmware (train) | MU | Cars | Status |
|---|---|---|---|
| `MHI2_ER_AU57x_K3663_1` | MU1425 | A6/A7 C7 | ✅ Tested |

The installer refuses any other firmware. To get yours added, [open an issue](https://github.com/tfourj/MIB2-Patcher/issues) with:

- The train name and MU version, as M.I.B. shows them (also in the name of the M.I.B. backup folder, e.g. `MU1425-MHI2_ER_AU57x_K3663_1-...`).
- The car, model year and whether it has CarPlay.
- `lsd.jxe` of your firmware, as a download link (about 45 MB). It is in an M.I.B. backup, or copy it to the SD card over SSH:
  `mount -uw /net/mmx/fs/sda0; cp /net/mmx/ifs/lsd.jxe /net/mmx/fs/sda0/`
- `lsd.sh`, copied the same way from `/net/mmx/mnt/app/eso/hmi/lsd/lsd.sh`.

Send only these files, not the whole M.I.B. backup: it holds the unit's passwords and coding.

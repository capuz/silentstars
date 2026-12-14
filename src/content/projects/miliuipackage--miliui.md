---
repo: "MiliUIPackage/MiliUI"
name: "MiliUI"
description: "Integrated UI for World of Warcraft that simplifies setup steps and is ready to use as soon as it is installed."
originalDescription: "魔獸世界整合UI， 簡化設定步驟，隨裝隨用。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/MiliUIPackage/MiliUI"
homepage: "https://addons.miliui.com/wow/mili-ui"
language: "Lua"
languages: ["Lua"]
languagePcts: [99]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2024-01-17T22:06:16Z"
lastCommitAt: "2026-12-14T10:01:50Z"
lastReleaseAt: "2024-02-06T23:17:25Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 81
maintainers: ["MiliChang"]
openGraphImageUrl: "https://opengraph.githubassets.com/c97ed1b257b0389d6474025778af9a27bea0e1c84c43890a2ba78f4a8ab3593a/MiliUIPackage/MiliUI"
---

# MiliUI Package

An integrated UI package for World of Warcraft (Retail): 14 in-house addons plus a selection of third-party addons with tuned default settings. Extract and use.

**Download and discussion:** [addons.miliui.com](https://addons.miliui.com)

---

## Installation

This repo **is an `Interface/` folder itself**, not a single addon.

1. Close the game.
2. Download this repo (`Code → Download ZIP`, or `git clone`).
3. Copy the `AddOns` folder inside it over `World of Warcraft\_retail_\Interface\AddOns`.
4. Launch the game and, in the AddOns list on the character selection screen, make sure all addons are checked.

> **Updates also work by overwriting.** Addon folders left over from an older version that the new version has removed will not disappear on their own, because addons have no permission to delete files on disk. The package detects these leftovers and disables them automatically. You can also delete the folders yourself.

Settings are stored in `WTF\`. Overwriting `AddOns\` does not touch your settings.

---

---
repo: "GoodGuysFree/nms-savecraft"
name: "nms-savecraft"
description: "NMS Savecraft: a free No Man's Sky save editor built around moving things between saves"
readmeQualityOk: true
url: "https://github.com/GoodGuysFree/nms-savecraft"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 5
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-12-10T23:07:52Z"
lastCommitAt: "2026-12-26T10:21:29Z"
lastReleaseAt: "2026-12-26T10:30:39Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 38
maintainers: ["GoodGuysFree"]
openGraphImageUrl: "https://opengraph.githubassets.com/1602f919df205b1511d5a0048a52e32a293f6c123dcd62c4796925e65869c046/GoodGuysFree/nms-savecraft"
---

# NMS Savecraft

A No Man's Sky save editor built around moving things between saves (ships, multitools,
bases, corvettes, companions, frigates). Every save is backed up before it changes, and
almost every change can be undone.

## Status

0.1.6 is the current release, for No Man's Sky 7.16 on Steam, GOG and Xbox (Game Pass on
PC). About 5,200 tests (`uv run --extra dev pytest`).
Development needs the [NMS Save Vault](https://github.com/GoodGuysFree/nms-save-vault)
checkout beside this one, in a folder named `NMSVault`: its core library comes from there.
From this repo's folder:

```
git clone https://github.com/GoodGuysFree/nms-save-vault ../NMSVault
```

To work on Savecraft, see [CONTRIBUTING.md](https://github.com/GoodGuysFree/nms-savecraft/blob/HEAD/CONTRIBUTING.md); to make a release, see
[RELEASING.md](https://github.com/GoodGuysFree/nms-savecraft/blob/HEAD/RELEASING.md).

## Install

On Windows:

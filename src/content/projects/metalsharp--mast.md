---
repo: "metalsharp/mast"
name: "mast"
description: "Windows Programs on Apple Silicon, Faster Than Wine. On MacOS 15+"
readmeQualityOk: true
url: "https://github.com/metalsharp/mast"
homepage: "https://metalsharpmac.com/mast.html"
language: "C++"
languages: ["C++", "C"]
languagePcts: [42, 29]
stars: 285
forks: 12
openIssues: 6
closedIssues: 32
watchers: 1
contributors: 13
recentReleases: 3
createdAt: "2026-12-20T15:54:08Z"
lastCommitAt: "2026-12-29T17:50:04Z"
lastReleaseAt: "2026-12-27T21:35:05Z"
status: "newborn"
tags: []
healthScore: 97
undervaluedScore: 31
maintainers: ["aaf2tbz", "dttdrv", "mathiash98"]
openGraphImageUrl: "https://opengraph.githubassets.com/371812b237a1b43936f114baa02ede10c1d61da9d157a4c92fb3af3ea3827533/metalsharp/mast"
---

___

  
Mast runs Windows programs on Apple silicon Macs with macOS 27 or later. It loads them as they are, translates
their x86-64 code to arm64 with its own translator, and answers their Windows API calls with arm64 code written for Mast from
public documentation. It is a framework and a library, `mast.framework` and `libmast.dylib`, with an app around them.
A second build runs with Rosetta 2 on macOS 15 and later.

> **Important**
>
> **Mast is in early development. Expect bugs, crashes and games that don't run yet.** What works today can break tomorrow. [Games that were tried](https://github.com/metalsharp/mast/blob/HEAD/docs/games.md)
> says how far each came, and a [report](https://github.com/metalsharp/mast/issues/new/choose) of what went wrong helps.

## Get it

| Your Mac | Download |
| --- | --- |
| Apple silicon, macOS 27 or later | `Mast-VERSION-arm64.dmg` |
| Apple silicon, macOS 15 or 26 | `Mast-VERSION-x86_64.dmg`, which runs with Rosetta 2 |

Both are on the [releases page](https://github.com/metalsharp/mast/releases). Open the image and drag Mast into Applications.

With [Homebrew](https://brew.sh), which takes the right one for your Mac:

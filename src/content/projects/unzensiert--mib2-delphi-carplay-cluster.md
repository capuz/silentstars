---
repo: "Unzensiert/mib2-delphi-carplay-cluster"
name: "mib2-delphi-carplay-cluster"
description: "CarPlay titles, calls and turn arrows in the VW instrument cluster for MIB2 Standard Delphi 02xx (MST2_EU_VW_P0231D). First public project for this unit and for the monochrome cluster, as far as I could find. Runs in one test car. Non-commercial, at your own risk."
readmeQualityOk: true
url: "https://github.com/Unzensiert/mib2-delphi-carplay-cluster"
language: "Java"
languages: ["Java"]
languagePcts: [68]
topics: ["carplay", "delphi", "instrument-cluster", "mib2", "qnx", "volkswagen", "vw", "touran"]
stars: 13
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-12-22T08:56:34Z"
lastCommitAt: "2026-12-29T10:27:23Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 18
maintainers: ["Unzensiert"]
openGraphImageUrl: "https://opengraph.githubassets.com/3a26b1a6c4ed432530672fe86ab206aebb1d1e50e1e50966edf43de3caa186fe/Unzensiert/mib2-delphi-carplay-cluster"
---

# CarPlay titles, calls and turn arrows in the VW instrument cluster – MIB2 Standard **Delphi 02xx**

[Deutsch](https://github.com/Unzensiert/mib2-delphi-carplay-cluster/blob/HEAD/README.de.md)

> **Caution**
>
> **Tested in exactly one car.** It changes files on your head unit and could leave you with a dead radio. You use it entirely at your own risk.
> Do not install it without working root access (telnet), the original firmware update at hand and a recovery plan you have **tried beforehand**.
> Never operate the head unit or this mod while driving.

## What it does

| Module | Shows in the cluster | How | Risk |
|---|---|---|---|
| `titel` | Track title, artist and album instead of the fixed text "Apple CarPlay" | Java only | medium |
| `anruf` | Call state and caller during CarPlay | Java only | medium |
| `navi` | Turn arrow, distance or bar, street name and, if the app sends them, lanes and side roads of the CarPlay route | Java + a preload library in the iPhone driver process | **high** |

**As far as I could find (December 2026), this is**

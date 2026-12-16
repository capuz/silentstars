---
repo: "Nightfallstorm/OpenPapyrus"
name: "OpenPapyrus"
description: "Re-implementation of Skyrim's Papyrus Engine"
readmeQualityOk: true
url: "https://github.com/Nightfallstorm/OpenPapyrus"
language: "C++"
languages: ["C++"]
languagePcts: [97]
stars: 12
forks: 2
openIssues: 5
closedIssues: 1
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2026-09-28T14:06:47Z"
lastCommitAt: "2026-12-16T09:07:45Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 82
undervaluedScore: 37
maintainers: ["Nightfallstorm", "InTheBottle", "GigaChadSaladin"]
openGraphImageUrl: "https://opengraph.githubassets.com/f0c4aa2705d26f59a6a4e3ffb9b6029947547a31c18e357a2ae24284a3f87fa1/Nightfallstorm/OpenPapyrus"
discussionCount: 0
---

# OpenPapyrus

A re-creation of Skyrim's Papyrus script engine (`VirtualMachine`), with new improvements and tweaks on top.

The engine is reverse engineered from Skyrim SE 1.5.97 and rebuilt as readable C++, so the original behavior can be
understood, verified and then improved. The long-term direction is a complete Papyrus engine with significant improvements
to script processing, bug fixes, and papyrus native APIs for great parallelization and functionality to improve the capabilities
of papyrus scripts to do work efficiently.

## Layout

The source is split into two parallel implementations of the same engine:

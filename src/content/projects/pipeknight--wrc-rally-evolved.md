---
repo: "PipeKnight/wrc-rally-evolved"
name: "wrc-rally-evolved"
description: "WRC: Rally Evolved / WRC avec Sébastien Loeb: native Windows recompilation from your own PlayStation 2 disc."
readmeQualityOk: true
url: "https://github.com/PipeKnight/wrc-rally-evolved"
language: "Python"
languages: ["Python"]
languagePcts: [81]
stars: 17
forks: 0
openIssues: 3
closedIssues: 4
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-04T12:51:41Z"
lastCommitAt: "2026-12-29T10:24:30Z"
lastReleaseAt: "2026-12-14T22:43:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 81
undervaluedScore: 46
maintainers: ["PipeKnight"]
openGraphImageUrl: "https://opengraph.githubassets.com/3f04c86fe6acad60b95f5c0cd80ba996ffa3a9f8b8f1873337082b12ea4c0080/PipeKnight/wrc-rally-evolved"
---

# WRC: Rally Evolved Recomp

## After v1.0.2, not released yet

On Windows, if Direct3D 12 falls back to the older FXC shader compiler, startup now skips shaders for unused resolutions. The first manual switch to a different scale can take longer. Auto keeps its fast return to 1×. DXC, Vulkan and Metal keep their existing behavior.

## Changes in v1.0.2

[Release files](https://github.com/PipeKnight/wrc-rally-evolved/releases/tag/v1.0.2)

A setup that was closed at the wrong moment works again. If 1.0.1 or an older version was closed while it unpacked the graphics library, half a file stayed behind and every later start of the setup failed. Now the setup unpacks each download aside and puts it in place only when it is complete. If you are stuck there, this version starts with a new folder, so nothing has to be deleted by hand.

The progress of the setup moves while it downloads and compiles, and says what it is doing. Before, it could stand still for minutes.

The setup compiles with as many jobs as the processor has threads, at most eight, and with one job for every 2 GB of memory. Before, it always took eight.

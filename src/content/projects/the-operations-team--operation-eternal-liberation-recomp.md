---
repo: "The-OPERATIONS-Team/Operation-eternal-liberation-recomp"
name: "Operation-eternal-liberation-recomp"
description: "Static recompilation of ace combat infinity"
readmeQualityOk: true
url: "https://github.com/The-OPERATIONS-Team/Operation-eternal-liberation-recomp"
language: "C"
languages: ["C"]
languagePcts: [83]
stars: 37
forks: 4
openIssues: 1
closedIssues: 1
watchers: 5
contributors: 3
recentReleases: 5
createdAt: "2026-05-16T14:34:34Z"
lastCommitAt: "2026-12-29T10:25:05Z"
lastReleaseAt: "2026-12-29T10:28:22Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 85
undervaluedScore: 43
maintainers: ["windofxy", "y0rh4p0d", "sal063"]
openGraphImageUrl: "https://opengraph.githubassets.com/186478ee04199b91eeab88849ce53ac11658e271f051b144f265e01d867e7883/The-OPERATIONS-Team/Operation-eternal-liberation-recomp"
---

# Operation eternal liberation static recompilation

A static recompilation of the PS3 version of ACE COMBAT INFINITY (NPUB31347) to native x86-64 Windows code.

The game's PowerPC and SPU code is translated to C ahead of time and compiled like any other program, so nothing is interpreted or JIT-compiled while you play. The PS3 operating system and the system libraries the game calls are reimplemented by the runtime in `gen/`. Graphics run through a Vulkan renderer that translates the PS3 GPU's command stream and shaders as the game issues them.

The official servers shut down in 2018. By default, the runtime answers the game's online calls locally and removes the fuel requirement, so the campaign can be played offline.

No game code or data is in this repository. You need your own copy of the game and you generate the recompiled sources yourself.

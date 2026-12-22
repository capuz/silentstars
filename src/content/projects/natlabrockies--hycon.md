---
repo: "NatLabRockies/hycon"
name: "hycon"
description: "Open-source controller for hybrid power plants"
readmeQualityOk: true
url: "https://github.com/NatLabRockies/hycon"
homepage: "https://natlabrockies.github.io/hycon/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 15
forks: 19
openIssues: 12
closedIssues: 24
watchers: 10
contributors: 13
recentReleases: 0
createdAt: "2023-09-27T19:22:14Z"
lastCommitAt: "2026-12-22T20:11:42Z"
lastReleaseAt: "2026-07-16T21:53:12Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 77
undervaluedScore: 52
maintainers: ["misi9170", "paulf81"]
openGraphImageUrl: "https://opengraph.githubassets.com/8e3918723b9415b49597dfd3cab61995a66ff02c74b213740591f85fceb1c6c4/NatLabRockies/hycon"
---

# Hycon

Hycon is a python-based tool for real-time hybrid power plant control.
Hycon will primarily be run in simulation, although we intend that it could be
used for physical plants in future.

Hycon provides plant-level (and hybrid plant-level) controls such as
wake steering control, spatial filtering/consensus, active power control,
and coordinated control of hybrid power plant assets;
and creates an entry point for the development of more advanced controllers.

Hycon will interface with various simulation testbeds and lower level
controllers, including:
- [Hercules](https://github.com/NatLabRockies/hercules)
- [FAST.Farm](https://github.com/OpenFAST/openfast)
- [ROSCO](https://github.com/NatLabRockies/rosco)

Hycon controllers will also call on design tools such as
[FLORIS](https://github.com/NatLabRockies/floris).

## WETO software

Hycon is primarily developed with the support from the U.S. Department of Energy and
is part of the [WETO Software Stack](https://natlabrockies.github.io/WETOStack).
For more information and other integrated modeling software, see:

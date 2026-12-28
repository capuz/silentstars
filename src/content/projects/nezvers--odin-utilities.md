---
repo: "nezvers/odin_utilities"
name: "odin_utilities"
description: "Collection of systems for apps and games. Each with Raylib and Karl2d demo examples"
readmeQualityOk: true
url: "https://github.com/nezvers/odin_utilities"
language: "Odin"
languages: ["Odin"]
languagePcts: [97]
stars: 18
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-03-16T14:26:20Z"
lastCommitAt: "2026-12-28T13:53:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 59
maintainers: ["nezvers"]
openGraphImageUrl: "https://opengraph.githubassets.com/b3ab110841ab3de2df6a2c5219b658cfa8fe4d3df5670242cbeb9004ea0a8155/nezvers/odin_utilities"
---

# odin_utilities
 Collection of Odin utility libraries for game and app development.    
 Libraries are bite sized and data only and avoiding allocations if possible.    
 Each one comes with demo example and if needed glue code at least for Raylib.    

## Run a library demo
Every library with a window has two thin demo programs that share one set of demos: `demo_raylib/` (raylib, comes with Odin's `vendor:raylib`) and `demo_karl2d/` (Karl2D).

**Setup, once on a fresh clone.** The Karl2D demos and the `glue_karl2d` packages import a `karl2d/` folder next to the libraries: a git submodule, [nezvers/karl2d_fork](https://github.com/nezvers/karl2d_fork) (branch `render3d`: Karl2D plus the 3D layer these libraries use), not the upstream Karl2D, pinned to the commit these libraries were tested with. Clone with the submodule, or fetch it afterwards:

```sh
git clone --recurse-submodules https://github.com/nezvers/odin_utilities.git
git submodule update --init --depth 1 karl2d       # in a clone made without --recurse-submodules
git submodule update --init karl2d                  # after a pull that moved the pinned commit
```

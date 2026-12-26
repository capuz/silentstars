---
repo: "ivsg-psu/PathPlanning_GridFreePathPlanners_BoundedAStar"
name: "PathPlanning_GridFreePathPlanners_BoundedAStar"
description: "The repo for grid-free path planning using Bounded A-star algorithm, first started by Seth Tau (2019+)"
readmeQualityOk: true
url: "https://github.com/ivsg-psu/PathPlanning_GridFreePathPlanners_BoundedAStar"
language: "MATLAB"
languages: ["MATLAB"]
languagePcts: [97]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 10
recentReleases: 0
createdAt: "2021-04-15T15:46:13Z"
lastCommitAt: "2026-12-26T10:28:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 90
undervaluedScore: 40
maintainers: ["ivsg-psu"]
openGraphImageUrl: "https://opengraph.githubassets.com/f937cf6c6f3bcb7c67fc164fd8f16c94c0540feeed1ad7c355dcbe3a2c285d34/ivsg-psu/PathPlanning_GridFreePathPlanners_BoundedAStar"
---

# PathPlanning_GridFreePathPlanners_BoundedAStar
The repo for grid-free path planning using Bounded A-star algorithm, first started by Seth Tau (2019+), developed by Steve Harnett, and currently maintained by Dr. Brennan (sbrennan@psu.edu) and Kaelea Hayes (kaeleahayes@psu.edu).  This repo contains the bounded A* grid free path planner, variations of this path planner, and supporting infrastructure.  The visibility graph (vgraph) creation tools are in the VGraph library and the map tools in the MapGen library; the main demo, `script_demo_BoundedAStar`, installs both.

## Getting Started
### Installation

1. Use MATLAB R2025b, the release this code is tested on.
2. Clone the repo:

   ```sh
   git clone https://github.com/ivsg-psu/PathPlanning_GridFreePathPlanners_BoundedAStar
   ```

3. Run `script_demo_BoundedAStar` in the root folder. The first run downloads the libraries listed in `dependencies.json` from GitHub into a `Utilities` folder (about 370 MB), so it needs the internet once. It then puts everything on the MATLAB path and opens a menu of demos.
4. If no error appears and the menu opens, it works. Click a demo, or type its number:

---
repo: "uw-cryo/groundcontrol"
name: "groundcontrol"
description: "Fetch ground control points for any AOI and assess DEM accuracy, with rigorous 3D CRS/datum/epoch handling"
readmeQualityOk: true
url: "https://github.com/uw-cryo/groundcontrol"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["dem", "elevation", "geodesy", "geospatial", "gnss", "lidar"]
stars: 5
forks: 0
openIssues: 6
closedIssues: 3
watchers: 0
contributors: 7
recentReleases: 6
createdAt: "2026-06-26T01:47:30Z"
lastCommitAt: "2026-12-29T17:05:05Z"
lastReleaseAt: "2026-12-24T20:15:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 83
undervaluedScore: 53
maintainers: ["dshean", "bpurinton"]
openGraphImageUrl: "https://opengraph.githubassets.com/eaaa386ba30b7627b7d315f5b9122c45a4ed955879873d3b087db19014f551f6/uw-cryo/groundcontrol"
---

# groundcontrol

Fetch ground control points for an arbitrary AOI and assess DEM accuracy, with rigorous
3D CRS / datum / epoch handling. Given a DEM, groundcontrol samples the control, runs the
accuracy assessment, and produces the analysis and visualization.

*Casa Grande, AZ: control from five sources over the 3DEP hillshade (left) and the DTM
validation figure with per-segment statistics (right).
Click either image for full resolution.*

## Install

Install from a git tag and pin it. The schema is not frozen yet, so column names can
still change between minor versions.

```bash
pip install git+https://github.com/uw-cryo/groundcontrol.git@v0.7.0
```

> ⚠️ `pip install groundcontrol` installs an **unrelated, abandoned** PyPI package, not
> this library. Use the git URL. A conda-forge package is the planned channel; see
> [install notes](https://github.com/uw-cryo/groundcontrol/blob/main/docs/quickstart.md) for `--no-deps` installs and the `pyarrow` trap.

## Quick start

**Assess your own DEM.** The DEM is the only required input. The AOI defaults to the
DEM footprint, the control is fetched for you, and the results land in
`dem_groundcontrol/` next to it.

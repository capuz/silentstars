---
repo: "kaktus40/CesiumJs-open-sensor"
name: "CesiumJs-open-sensor"
description: "A Cesium plugin for visualizing sensor volumes"
readmeQualityOk: true
url: "https://github.com/kaktus40/CesiumJs-open-sensor"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [86]
stars: 53
forks: 101
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 7
recentReleases: 4
createdAt: "2014-08-09T05:19:27Z"
lastCommitAt: "2026-12-17T11:28:50Z"
lastReleaseAt: "2026-12-17T11:23:23Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 88
undervaluedScore: 52
maintainers: ["kaktus40"]
openGraphImageUrl: "https://opengraph.githubassets.com/b5ff771542eb6e995b496a517559721e82bca1ae2ae0c95e06667d504d126244/kaktus40/CesiumJs-open-sensor"
---

# CesiumJs-open-sensor (`cesiumjs-open-sensor` v2.5.0)

**GPGPU-First 3D Sensor Volumes, RF Antenna Patterns, Exact Terrain/3D-Tiles Occlusion, Viewshed/Heatmap Rendering & Shadow-Zone Analysis for Open-Source CesiumJS** _(zero Cesium ion SDK required)_.

- **npm package**: `cesiumjs-open-sensor` (`npm install cesiumjs-open-sensor cesium`)
- **GitHub repository**: `https://github.com/kaktus40/CesiumJs-open-sensor`
- **Legacy v1 archive (`cesium-sensors`)**: git tag `legacy`

---

## Why `cesiumjs-open-sensor`? (Open-Source Alternative to Cesium ion SDK Sensor Volumes)

Open-source CesiumJS removed built-in sensor volumes (`ConicSensor`, `RectangularSensor`, `CustomPatternSensor`) and viewshed/occlusion analytics in favor of the commercial **Cesium ion SDK**. `cesiumjs-open-sensor` v2 fills that gap with a **modern, Apache-2.0, GPGPU-first engine** built for **CesiumJS `1.147.0`**:

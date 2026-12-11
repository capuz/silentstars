---
repo: "weilueluo/rigfit"
name: "rigfit"
description: "Automatically assemble 3D models from images"
readmeQualityOk: true
url: "https://github.com/weilueluo/rigfit"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["3d", "game-dev", "gltf", "mesh-processing", "python", "rigging", "skinning"]
stars: 58
forks: 6
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-08T12:37:01Z"
lastCommitAt: "2026-12-11T19:54:42Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 26
maintainers: ["weilueluo"]
openGraphImageUrl: "https://opengraph.githubassets.com/4dfb8e5122c98efc95e04f7548cc193d183974c067e12c82214f0b3f720615c5/weilueluo/rigfit"
---

# rigfit

**Automatically assemble 3D models from images.**



https://github.com/user-attachments/assets/eefd81e3-84b7-4841-ba00-e34dd623e0f0

---

## What It Does



Works on characters, creatures, vehicles, and props — **no templates, no rigging rules, and no manual placement.**

---

## Comparison







| Method | Ranger Overlaps ↓ | Warhorse Overlaps ↓ | Mech Overlaps ↓ | Notes |
|---|---:|---:|---:|---|
| **RigFit (Ours)** | **8,577** | **6,021** | **9,714** | 65%–96% fewer mesh overlaps; rigid parts keep their exact shape |
| Raw Placement | 39,594 | 28,565 | 27,419 | Heavy clipping and mis-scaled parts |
| Blender SW + DT | 172,251 | 100,231 | 80,256 | Shrinkwrap crushes armor and cloth into the base |
| RSWT + ARAP | 198,094 | 31,794 | 72,711 | High clipping and heavy surface distortion |


---…

---
repo: "Sytwu/VITRO"
name: "VITRO"
description: "VITRO: Extracting Objects Sealed in Refractive Containers with Gaussian Ray Tracing"
readmeQualityOk: true
url: "https://github.com/Sytwu/VITRO"
homepage: "https://sytwu.github.io/VITRO/"
language: "Python"
languages: ["Python"]
languagePcts: [81]
topics: ["3d-gaussian-splatting", "3d-reconstruction", "gaussian-splatting", "ray-tracing", "refraction", "transparent-objects", "cultural-heritage", "digitization", "inverse-rendering", "museum-specimens"]
stars: 13
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-06T21:03:33Z"
lastCommitAt: "2026-12-11T19:53:58Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 18
maintainers: ["Sytwu"]
openGraphImageUrl: "https://opengraph.githubassets.com/e95c449ddc259ce6071c6edc639cf772f0745cfde1e209d19763a7a27816c2a2/Sytwu/VITRO"
---

**TL;DR** VITRO reconstructs an object sealed in a refractive container, such as a museum specimen jar or a resin block, from photos taken through it. It returns the object alone as 3D Gaussians, free of the container and the medium inside it.

- Gaussian ray tracing that bends every ray through the closed container and fills it with a learned medium.
- Two priors, a Refracted Visual Hull and Ref-IDU, clear the haze that real captures leave around the object.
- The extracted object renders at 394 FPS, over 4,000× faster than implicit methods, and halves the Chamfer distance of the best baseline on real captures.

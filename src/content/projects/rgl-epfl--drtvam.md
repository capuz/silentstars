---
repo: "rgl-epfl/drtvam"
name: "drtvam"
description: "An inverse rendering framework for tomographic volumetric additive manufacturing. Developed at EPFL."
readmeQualityOk: true
url: "https://github.com/rgl-epfl/drtvam"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 69
forks: 9
openIssues: 8
closedIssues: 26
watchers: 4
contributors: 7
recentReleases: 0
createdAt: "2024-11-17T12:07:08Z"
lastCommitAt: "2026-12-29T13:39:56Z"
lastReleaseAt: "2026-08-23T23:41:12Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 48
maintainers: ["roflmaostc", "zhestyatsky", "lnuic"]
openGraphImageUrl: "https://opengraph.githubassets.com/526f02cc82707dc86db4c124b5952acd9e0b4b799be03ff7cd60964d952134c3/rgl-epfl/drtvam"
discussionCount: 0
---

Dr.TVAM calculates the light patterns for [Tomographic Volumetric Additive Manufacturing (TVAM)](https://www.youtube.com/watch?v=w6weg4noMIY): 3D printing in a rotating vial, in under a minute.
It simulates the physical light transport with the [Mitsuba renderer](https://www.mitsuba-renderer.org/) and optimizes the patterns on the GPU with differentiable rendering.

**To our knowledge, Dr.TVAM is currently the [fastest](#speed) and most [feature-rich](#what-it-can-do) framework for TVAM.**
If you miss a feature, or if another implementation is faster, please [open an issue](https://github.com/rgl-epfl/drtvam/issues/new).

It is free, but **strictly for [academic, non-commercial use](#license)**.

> **Online workshop in spring 2027:** after the first one in 2026, there will be another one. [Sign up here](https://forms.office.com/e/3E0SeYUR1X?origin=lprLink) to receive the details.

## Quickstart

```bash
pip install drtvam
```

Save this as `config.json`, and put [benchy.ply](https://github.com/rgl-epfl/drtvam/raw/main/docs/src/resources/benchy.ply) into the same folder (all lengths in mm, extinction in 1/mm):

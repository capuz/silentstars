---
repo: "springcraft-ai/springrep"
name: "springrep"
description: "An exact B-rep geometry kernel in Rust"
readmeQualityOk: true
url: "https://github.com/springcraft-ai/springrep"
homepage: "https://springcraft-ai.github.io/springrep/"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["b-rep", "cad", "conformance"]
stars: 110
forks: 15
openIssues: 37
closedIssues: 84
watchers: 3
contributors: 14
recentReleases: 7
createdAt: "2026-11-14T01:16:09Z"
lastCommitAt: "2026-12-11T18:59:02Z"
lastReleaseAt: "2026-12-05T23:57:50Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 94
undervaluedScore: 37
maintainers: ["springcraft-dgx-spark[bot]", "erikmchut", "frarredondo"]
openGraphImageUrl: "https://opengraph.githubassets.com/f83770c8cbbe74b625bc13b3d67b659183009cd10ee6e0cbda119a4577bb52d8/springcraft-ai/springrep"
---

# springrep

An exact boundary-representation (B-rep) geometry kernel, in safe Rust with no dependencies.

springrep builds solids from exact analytic and swept surfaces. Every operation returns a solid
that passes the validity checker, or an error.

- **Build:** extrude, revolve and sweep planar profiles, along a path or a helix.
- **Combine:** union, intersection and difference.
- **Finish:** chamfers and fillets, of one size or varying along an edge, shells and drafts.
- **Measure:** area, volume, mass properties, bounding boxes, closest distances and ray crossings,
  from the exact geometry.
- **Exchange:** read and write STEP AP214, and make watertight triangle meshes for display.
- **History:** every face carries the names of the operations that made it, so a later operation
  selects faces and edges by name.

## Example

A plate with a filleted bore through it:

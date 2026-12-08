---
repo: "netrondev/cadrs"
name: "cadrs"
description: "A parametric, feature-based CAD app in Rust, with a Bevy UI and rust nurbs b-rep kernel."
readmeQualityOk: true
url: "https://github.com/netrondev/cadrs"
homepage: "https://cadrs.net/"
language: "Rust"
languages: ["Rust", "GLSL"]
languagePcts: [59, 25]
topics: ["3d", "bevy", "cad", "rust", "onshape"]
stars: 192
forks: 26
openIssues: 23
closedIssues: 167
watchers: 2
contributors: 14
recentReleases: 10
createdAt: "2026-09-30T10:47:46Z"
lastCommitAt: "2026-12-08T15:28:15Z"
lastReleaseAt: "2026-11-29T14:53:56Z"
status: "thriving"
tags: ["funded", "release_machine"]
healthScore: 97
undervaluedScore: 35
maintainers: ["rvdende", "angelobartolome", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1397636530/305fe675-734b-49b2-adbf-d7042b6f5d2d"
fundingLinks: ["GITHUB:https://github.com/rvdende"]
---

# cadrs

[cadrs.net](https://cadrs.net) presents cadrs in twelve languages. You can [use cadrs in the browser](https://cadrs.net/app/) or read the [documentation](https://cadrs.net/docs/).

**A parametric, feature-based CAD app written in Rust**, with a Bevy UI and its own pure-Rust
B-rep modeling kernel. Its workflow is sketch on a plane, constrain and dimension,
build parts from features, put them together in assemblies, and make drawings from them.

- **Sketching**: lines, rectangles, circles, arcs, splines, Bézier curves, ellipses, polygons,
  slots, points and text. Snapping and inference to points, midpoints, centres, intersections,
  alignments and part edges. Geometric constraints and driving dimensions, with a
  least-squares solver that keeps the sketch consistent while you drag. Trim, extend, split,
  offset, mirror, patterns, and Use (project) of part edges.
- **Part Studios**: extrude, revolve, sweep, loft, fillet, chamfer, shell, draft, hole
  (counterbore, countersink, tapped; ISO and ANSI tables), linear and circular patterns,
  mirror, booleans, Transform, planes, mate connectors, thicken, fill and helix. Every feature
  can be edited later, and the part rebuilds.

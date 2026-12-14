---
repo: "netrondev/cadrs"
name: "cadrs"
description: "A parametric, feature-based CAD app in Rust, with a Bevy UI and rust nurbs b-rep kernel."
readmeQualityOk: true
url: "https://github.com/netrondev/cadrs"
homepage: "https://cadrs.net/"
language: "Rust"
languages: ["Rust", "GLSL"]
languagePcts: [61, 24]
topics: ["3d", "bevy", "cad", "rust", "onshape"]
stars: 224
forks: 31
openIssues: 193
closedIssues: 203
watchers: 3
contributors: 15
recentReleases: 10
createdAt: "2026-09-30T10:47:46Z"
lastCommitAt: "2026-12-14T04:11:32Z"
lastReleaseAt: "2026-11-29T14:53:56Z"
status: "thriving"
tags: ["funded", "release_machine"]
healthScore: 89
undervaluedScore: 31
maintainers: ["claude", "rvdende", "sloworks"]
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

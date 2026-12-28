---
repo: "opencodepers/Stream"
name: "Stream"
description: "Stream: a free, open-source Houdini-style procedural 3D editor in Rust. Node graphs, simulation, VEX-style scripting and USD."
readmeQualityOk: true
url: "https://github.com/opencodepers/Stream"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["3d", "desktop-app", "egui", "graphics", "modeling", "procedural", "rust", "sop", "wgpu"]
stars: 29
forks: 2
openIssues: 1
closedIssues: 3
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-12-05T17:00:42Z"
lastCommitAt: "2026-12-28T13:34:02Z"
lastReleaseAt: "2026-12-27T04:59:03Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 45
maintainers: ["opencodepers", "dependabot[bot]", "nathent2023-glitch"]
openGraphImageUrl: "https://opengraph.githubassets.com/8e31a587be23637288c8a0712efff85c0074683efa158fa3f5d7cd34c6a2b7c5/opencodepers/Stream"
---

# Stream

Stream is a desktop application for building geometry in a node network. It is one Rust process with an immediate-mode egui interface, a wgpu viewport, and a playbar. It is not Houdini, but its networks, nodes and parameters are named the same way, so a Houdini user can find their way around.

Stream has ten networks today: SOP, DOP, POP, FEM, VOP, CHOP, LOP, COP, MAT and TOP. Each network is a node graph that cooks a different kind of data; the SOP graph is the one that makes geometry.

**Try it in your browser:** <https://opencodepers.github.io/Stream/>. The same node graphs, viewport and Python panels run in the web build. Project page: <https://opencodepers.github.io/projects/stream.html>.

## Networks

### SOP (Surface Operators)

Builds geometry. Generators (box, sphere, grid, torus, tube, cone, circle, line, font, platonic) feed modifiers (transform, mountain, noise, twist, bend, taper, color, normal, subdivide, smooth, mirror) and combiners (merge, copy to points, boolean, fuse, peak, carve). Geometry is points, primitives and attributes, exported as OBJ or saved as JSON.

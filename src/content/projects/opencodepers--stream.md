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
stars: 30
forks: 3
openIssues: 1
closedIssues: 3
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-12-05T17:00:42Z"
lastCommitAt: "2026-12-29T23:02:43Z"
lastReleaseAt: "2026-12-27T04:59:03Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 45
maintainers: ["opencodepers", "dependabot[bot]", "nathent2023-glitch"]
openGraphImageUrl: "https://opengraph.githubassets.com/7ec9b1c6b3f19f32ebd61918443ef3beb17ac9533056bda5f80b0ebbec44b168/opencodepers/Stream"
---

# Stream

Stream is a desktop application for building geometry in a node network. It is one Rust process with an immediate-mode egui interface, a wgpu viewport, and a playbar. It is not Houdini, but its networks, nodes and parameters are named the same way, so a Houdini user can find their way around.

Stream has ten networks today: SOP, DOP, POP, FEM, VOP, CHOP, LOP, COP, MAT and TOP. Each network is a node graph that cooks a different kind of data; the SOP graph is the one that makes geometry.

**Try it in your browser:** <https://opencodepers.github.io/Stream/>. The same node graphs, viewport and Python panels run in the web build. Project page: <https://opencodepers.github.io/projects/stream.html>.

**Version 0.8.1** adds attribute Delete, Rename, Swap, Combine and Remap, geodesic sphere and box UV unwrap with a 2D UV View, UV noise, UDIM tiles 1001 to 1110 and UV bake to PNG and glTF ([CHANGELOG.md](https://github.com/opencodepers/Stream/blob/HEAD/CHANGELOG.md), [docs/UV.md](https://github.com/opencodepers/Stream/blob/HEAD/docs/UV.md)).

---
repo: "Arcodiant/carve"
name: "carve"
description: "A 3D modelling tool for Claude agents, served over MCP: define meshes by coordinates, see them through offscreen Vulkan renders, export glTF for games."
readmeQualityOk: true
url: "https://github.com/Arcodiant/carve"
language: "C#"
languages: ["C#"]
languagePcts: [99]
stars: 10
forks: 2
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-31T04:10:04Z"
lastCommitAt: "2026-12-19T08:43:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 49
maintainers: ["Arcodiant"]
openGraphImageUrl: "https://opengraph.githubassets.com/041aa40ba831a0347950b6de629483a5939d257e533b1531f58d6a3ce9df7697/Arcodiant/carve"
---

# Carve

Carve is a 3D modelling tool for Claude agents, served over MCP. An agent
defines meshes by coordinates or from primitives, edits them with tools (move,
extrude, cut, mirror, subdivide, displace), asks the mesh questions (`check`,
`select`), looks at it through offscreen renders, gives it UVs, materials,
parts, a skeleton, clips and morph targets, and exports a `.glb` that a game on
the [Empyrean](https://www.nuget.org/packages/Arcodiant.Empyrean) engine loads
as it is.

**patina** is its sister server for texture graphs: an agent builds a graph of
nodes, looks at it on a swatch, measures it with `check`, and exports PNGs a
carve material wears, or names the graph in a material directly.

## Install

Add both servers to the `.mcp.json` of the project whose agent should model
(change the paths to where this repo is checked out; leave out `patina` if you
do not need texture graphs):

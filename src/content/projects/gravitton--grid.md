---
repo: "gravitton/grid"
name: "grid"
description: "Generic 2D grids: rectangular, isometric and hexagonal, with sight and pathfinding"
readmeQualityOk: true
url: "https://github.com/gravitton/grid"
homepage: "https://pkg.go.dev/github.com/gravitton/grid"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["game-development", "go", "golang", "grid", "hexgrid", "astar", "field-of-view", "gamedev", "isometric", "line-of-sight"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2025-10-15T15:12:48Z"
lastCommitAt: "2026-12-22T20:12:25Z"
lastReleaseAt: "2026-12-04T09:53:13Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 79
undervaluedScore: 88
maintainers: ["tomas-novotny"]
openGraphImageUrl: "https://opengraph.githubassets.com/502723a1922ac70459b15cf1e8cae33f13579beefd50ea0116be065085d046ae/gravitton/grid"
---

Generic 2D grids: rectangular, isometric and hexagonal, with sight and pathfinding

## Features

- **Generic** – `Grid[T]` holds a value of any type per cell, in one flat array.
- **Four layouts** – rectangular, isometric, hexagonal flat-top and pointy-top, behind one API.
- **World space** – the cell under a point, the cells under a box, the cells a segment or a ray crosses, and the center, bounds and polygon of every cell.
- **Neighbors** – four or eight on a square grid, six on a hexagonal one, with range, ring, spiral and line.
- **Visibility** – line of sight and field of view on every layout, the same from either end.
- **Pathfinding** – A*, Dijkstra, greedy best-first and breadth-first, with fields for movement ranges and flow.
- **Regions** – immutable sets of cells with set operations, borders, growth and components.
- **Draw order** – the cells in view, back to front, whatever the layout.
- **Hex layout** – the world space of hexes kept outside a grid, over `gravitton/hexagon`.
- **Extras** – `Square` lattice queries, JSON, and `Seq` forms that allocate nothing.

The rules behind them are in the [package documentation][link-go-dev-reference].

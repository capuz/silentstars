---
repo: "gravitton/hexagon"
name: "hexagon"
description: "Hexagonal grid math: coordinates, ranges, lines and field of view"
readmeQualityOk: true
url: "https://github.com/gravitton/hexagon"
homepage: "https://pkg.go.dev/github.com/gravitton/hexagon"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["game-development", "go", "golang", "hex", "hexagon", "hexagonal-grid", "hexgrid", "axial-coordinates", "cube-coordinates", "field-of-view"]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2025-08-23T16:33:53Z"
lastCommitAt: "2026-12-22T20:12:25Z"
lastReleaseAt: "2026-11-04T20:23:56Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 78
undervaluedScore: 80
maintainers: ["tomas-novotny"]
openGraphImageUrl: "https://opengraph.githubassets.com/acd77e1d44d6f48035a247ad647bbd5c727a1ab1b1584946d9f4633020354422/gravitton/hexagon"
---

Hexagonal grid math: coordinates, ranges, lines and field of view

## Features

- **Axial coordinates** – two integers per hex, the third cube coordinate derived.
- **Immutable** – every method returns a new value, and a `Hex` is a map key that compares with `==`.
- **Deterministic** – fractional hexes round the same on amd64 and arm64.
- **Traversal** – neighbors, range, ring, spiral, circles, sectors and lines, each with an allocation-free `Seq` form.
- **Chunks** – hexagonal chunks of any radius: the chunk, center, wrap and slice index of a hex, exact in integers.
- **Visibility** – exact, symmetric line of sight and field of view, with a single-sweep field over a whole range.
- **Cube space** – rotation by sixths of a turn, around any hex, and reflection across the q-, r- and s-axis.
- **Directions** – six of them, by increasing angle, with flat-top and pointy-top compass aliases.
- **Seven coordinate systems** – axial, offset and doubled, converting losslessly both ways.
- **Extras** – `geometry` interop, JSON, name parsing and `hextest` assertions.

The rules behind them are in the [package documentation][link-go-dev-reference].

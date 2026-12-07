---
repo: "ndsev/ndslive-math"
name: "ndslive-math"
description: "Covers NDS math aspects like coordinates and tiling implemented for multiple programming languages."
readmeQualityOk: true
url: "https://github.com/ndsev/ndslive-math"
language: "Python"
languages: ["Python"]
languagePcts: [25]
stars: 6
forks: 0
openIssues: 1
closedIssues: 15
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2024-08-01T13:58:28Z"
lastCommitAt: "2026-12-07T12:28:40Z"
lastReleaseAt: "2025-12-01T19:57:03Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 93
undervaluedScore: 75
maintainers: ["josephbirkner", "dependabot[bot]", "MisterGC"]
openGraphImageUrl: "https://opengraph.githubassets.com/37b714ee1e9468e84094dcb3607bc7cf6c075d60c4608e123d88836f2ed27bd7/ndsev/ndslive-math"
---

# ndslive-math

Mathematical utilities for [NDS.Live](https://nds.live/), provided as a single,
behaviour-identical library across **six languages**: C++, Python, Java,
JavaScript/TypeScript, Go, and Rust.

## What it does

`ndslive-math` implements the small set of geometry primitives that NDS.Live
tooling relies on:

- **WGS84 ↔ NDS coordinates** — convert between geographic longitude/latitude
  (degrees) and the NDS integer coordinate space, plus distance/bearing helpers.
- **Packed Tile IDs** — encode/decode NDS.Live tile identifiers (a Morton index
  plus a level), with geometry accessors and neighbour traversal.
- **Morton codes** — Z-order curve encoding/decoding for spatial indexing.
- **Bounding boxes** — axis-aligned boxes in NDS space, and helpers to enumerate
  the tiles covering a box.

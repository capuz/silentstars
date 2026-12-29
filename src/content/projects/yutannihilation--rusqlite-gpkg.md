---
repo: "yutannihilation/rusqlite-gpkg"
name: "rusqlite-gpkg"
description: "GeoPackage reader/writer built on top of rusqlite."
readmeQualityOk: true
url: "https://github.com/yutannihilation/rusqlite-gpkg"
homepage: "https://yutannihilation.github.io/rusqlite-gpkg/"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 16
forks: 2
openIssues: 2
closedIssues: 64
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-01-14T00:49:26Z"
lastCommitAt: "2026-12-29T14:38:15Z"
lastReleaseAt: "2026-05-02T01:32:16Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 67
maintainers: ["claude", "yutannihilation", "md5"]
openGraphImageUrl: "https://opengraph.githubassets.com/939da58b575da14d3bacd1587526c434e44038e2d1142472ccefd8337863a93b/yutannihilation/rusqlite-gpkg"
---

# rusqlite-gpkg

GeoPackage reader/writer built on top of [rusqlite](https://crates.io/crates/rusqlite).

## Web Demo

A simple GitHub Pages demo is available that generates `.gpkg` files in the
browser using a Web Worker + OPFS: a vector one (random points) and a raster one
(the Mandelbrot set as a tile pyramid, which you can explore on the page).

https://yutannihilation.github.io/rusqlite-gpkg/

See `web/README.md` for implementation details and design notes.

## Overview

`rusqlite-gpkg` provides a small API around the main GeoPackage concepts:

**Feature layers** (spatial data with geometry):
- `Gpkg` represents the GeoPackage connection.
- `GpkgLayer` represents a single feature layer (table with geometry column).
- `GpkgFeature` represents a single feature (row with geometry + properties).

**Attribute tables** (non-spatial tabular data, no geometry):
- `GpkgAttributeTable` represents a single attribute table.
- `GpkgAttributeRow` represents a single row (properties only).

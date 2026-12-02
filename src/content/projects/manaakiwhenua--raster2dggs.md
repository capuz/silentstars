---
repo: "manaakiwhenua/raster2dggs"
name: "raster2dggs"
description: "DGGS indexer for raster data"
readmeQualityOk: true
url: "https://github.com/manaakiwhenua/raster2dggs"
homepage: "https://pypi.org/project/raster2dggs/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["dggs", "raster", "h3", "gis", "rhealpix", "geohash", "maidenhead", "s2", "qth", "a5"]
stars: 49
forks: 8
openIssues: 4
closedIssues: 59
watchers: 7
contributors: 5
recentReleases: 0
createdAt: "2023-03-02T22:02:44Z"
lastCommitAt: "2026-12-01T23:55:22Z"
lastReleaseAt: "2025-04-30T02:18:21Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 95
undervaluedScore: 51
maintainers: ["alpha-beta-soup"]
openGraphImageUrl: "https://opengraph.githubassets.com/536458d0a809417514f930676a963f5314df5a7b83e392a08db25a83cd1dfae4/manaakiwhenua/raster2dggs"
---

# raster2dggs

Python-based CLI tool to index raster files to DGGS in parallel, writing out to Parquet.

This is the raster equivalent of [vector2dggs](https://github.com/manaakiwhenua/vector2dggs).

Currently this supports the following DGGSs:

- [H3](https://h3geo.org/)
- [rHEALPix](https://datastore.landcareresearch.co.nz/dataset/rhealpix-discrete-global-grid-system)
- [S2](http://s2geometry.io/)
- [A5](https://a5geo.org/)
- Via [DGGAL](https://github.com/IAAA-Lab/dggal): ISEA4R, ISEA9R, ISEA3H, ISEA7H, IVEA4R, IVEA9R, IVEA3H, IVEA7H, RTEA4R, RTEA9R, RTEA7H, HEALPix

> **A5 cell IDs** follow the [A5 v1 index](https://a5geo.org/docs/upgrade-guide) (pya5 ≥ 1.0). Output written by raster2dggs ≤ 0.18 carries v0 IDs: the cells are the same, but their IDs differ. Re-index the raster, or convert each existing ID with pya5's [`migrate`](https://a5geo.org/docs/api-reference/miscellaneous#migrate) function (`a5_migrate` in DuckDB).

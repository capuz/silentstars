---
repo: "honua-io/honua-sdk-js"
name: "honua-sdk-js"
description: "TypeScript geospatial SDK: one protocol-neutral contract over GeoServices REST, OGC API, STAC, WMS/WMTS/WFS, and OData — MapLibre-first runtime, GIS widget-migration codemod, and a platform-free MCP server."
readmeQualityOk: true
url: "https://github.com/honua-io/honua-sdk-js"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["geojson", "geospatial", "gis", "javascript", "mcp", "npm", "react", "sdk", "typescript", "honua"]
stars: 9
forks: 2
openIssues: 38
closedIssues: 1143
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-03T15:37:52Z"
lastCommitAt: "2026-12-27T09:57:38Z"
lastReleaseAt: "2026-05-11T06:01:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 99
undervaluedScore: 67
maintainers: ["mikemcdougall"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1171771524/4d212580-7f19-4f81-9608-1a2a86234f02"
---

# Honua JS SDK v1

> **MapLibre renders the map. Honua connects, queries, styles, and composes geospatial applications.**

Honua JS SDK v1 is a lean, Apache-2.0 TypeScript monorepo built around two composable packages:

- **[`@honua/sdk`](https://github.com/honua-io/honua-sdk-js/blob/HEAD/packages/sdk/package.json)** (`<= 25 KB gz` root) — Protocol-neutral geospatial client (`createHonua`) for OGC API Features, WFS / WFS-T 2.0, GeoServices REST, OData v4, STAC v1.1, GeoParquet v1/v2 (HTTP Range + row-group bbox pruning), PMTiles, COG (`registerCogProtocol`), FlatGeobuf, Zarr, and native `fetch` gRPC-Web, plus one-call `honua.mount()`, live geofenced streams, receipt-based `applyEdits`, and focused tree-shakeable subpaths.

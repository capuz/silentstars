---
repo: "honua-io/honua-server"
name: "honua-server"
description: "Cloud-native multi-protocol geospatial server — GeoServices REST, OGC API, WMS/WFS/WMTS/WCS, STAC, OData v4, vector tiles, MCP, and gRPC, backed by PostGIS"
readmeQualityOk: true
url: "https://github.com/honua-io/honua-server"
language: "C#"
languages: ["C#"]
languagePcts: [90]
topics: ["dotnet", "geoservices", "geospatial", "gis", "grpc", "honua", "map-server", "mcp", "odata", "ogc-api"]
stars: 17
forks: 4
openIssues: 212
closedIssues: 5510
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-12-17T19:16:29Z"
lastCommitAt: "2026-12-20T14:52:09Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 66
maintainers: ["mikemcdougall", "honua-io-bot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1118448533/d9201297-c476-4885-8048-b1f015685985"
discussionCount: 1
---

# Honua Server

**Cloud-native geospatial server.** One container exposes the same PostGIS-backed data through every major GIS protocol — GeoServices REST (GSR: FeatureServer, MapServer, ImageServer, VectorTileServer and more), OGC API (Features, Maps, Tiles, Coverages, Processes), classic OGC WMS/WFS/WMTS/WCS, STAC, OData v4, vector tiles (MVT/TileJSON), Terrain-RGB and elevation APIs, 3D Tiles, MCP for AI agents, and gRPC. Honua is GeoServices REST (GSR) compatible on the surfaces independent clients prove in the [client compatibility matrix](https://github.com/honua-io/honua-server/blob/HEAD/docs/reference/compatibility/client-matrix.md), which is generated from the latest client-lane runs; surfaces it lists as unproven are served without a compatibility claim. Behaviour is bounded by the [GeoServices parity matrix](https://github.com/honua-io/honua-server/blob/HEAD/docs/reference/compatibility/geoservices-parity.md). QGIS, MapLibre, Excel, and Power BI use the same layers — no ETL, no duplication, no GDAL toolchain to install.

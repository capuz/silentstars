---
repo: "mrauhala/meteocore"
name: "meteocore"
description: "Rust server for weather data: radar, NWP models, satellite, observations and alerts over OGC API EDR, Features, Maps and Tiles, WMS 1.3.0 and 3D Tiles. Reads GRIB2, Zarr, ODIM HDF5, GeoTIFF/COG, QueryData, NetCDF, BUFR, CAP and PostGIS. Binaries for Linux, macOS and Windows."
readmeQualityOk: true
url: "https://github.com/mrauhala/meteocore"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["3d-tiles", "bufr", "geotiff", "gis", "grib2", "hdf5", "meteorology", "nwp", "ogc-api", "ogc-api-edr"]
stars: 5
forks: 0
openIssues: 216
closedIssues: 513
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-25T23:00:13Z"
lastCommitAt: "2026-12-28T16:12:54Z"
lastReleaseAt: "2026-09-11T19:49:00Z"
status: "thriving"
tags: ["solo_builder", "under_pressure"]
healthScore: 92
undervaluedScore: 62
maintainers: ["mrauhala", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1b1b667d61e9ffa9cb0ffac5af883e6b390d73ea7e66f2fa3a6f3f80807c0b1c/mrauhala/meteocore"
---

# MeteoCore

A high-performance modular meteorological data server built in Rust. Implements [OGC API - EDR 1.2](https://ogcapi.ogc.org/edr/), [OGC API - Features 1.0](https://ogcapi.ogc.org/features/), [OGC API - Maps 1.0](https://ogcapi.ogc.org/maps/), [OGC API - Tiles 1.0](https://ogcapi.ogc.org/tiles/), [OGC WMS 1.3.0](https://www.ogc.org/standard/wms/), and [OGC 3D Tiles 1.1](https://www.ogc.org/standard/3dtiles/) over the same data sources. OGC API - Maps, Tiles and Features are composed as building blocks of one shared OGC API at the server root — one landing page, conformance declaration, OpenAPI document and collection catalog, each collection linking every access mechanism it offers ([#789](https://github.com/mrauhala/meteocore/issues/789)). Each standard is also served as its own per-API service (`/edr`, `/features`, `/maps`, `/tiles`, `/wms`, `/3dtiles`). A built-in `/preview` SPA renders every configured collection on a MapLibre canvas for quick visual smoke-testing; a bundled CesiumJS viewer serves volumetric 3D Tiles collections.

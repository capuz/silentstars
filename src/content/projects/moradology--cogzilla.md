---
repo: "moradology/cogzilla"
name: "cogzilla"
description: "Zero-GDAL Rust tile server & WASM renderer for COG, STAC, and Zarr (TiTiler-compatible)"
readmeQualityOk: true
url: "https://github.com/moradology/cogzilla"
homepage: "https://moradology.github.io/cogzilla/"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
topics: ["cloud-optimized-geotiff", "cog", "geospatial", "raster", "rust", "stac", "tile-server", "titiler", "gdal-alternative", "wasm"]
stars: 8
forks: 0
openIssues: 167
closedIssues: 1027
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-23T00:53:35Z"
lastCommitAt: "2026-12-23T10:42:18Z"
lastReleaseAt: "2026-11-23T21:58:01Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 97
undervaluedScore: 62
maintainers: ["moradology", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b3bd0e5625dd46493fd0c3b9f1bfc6d338efdc4bd5243d6badaba1f322e99d86/moradology/cogzilla"
---

Written in Rust. Runs as a server, on AWS Lambda, or entirely in the browser.

- **Drop-in for TiTiler.** Keep your map client and change the base URL.
- **Fast.** Up to 20× TiTiler's throughput on warm tiles, and 1.2–24× faster first views on cold cloud data.
- **Small.** One process and 15–49× less memory than TiTiler in the same tests.
- **Self-contained.** Formats, projections and rendering are built in, so there's no GDAL, PROJ or Python to install.

## Quick start

Start the server with Docker:

```bash
docker run --rm -p 8080:8080 ghcr.io/moradology/cogzilla:0.18.0
```

Open <http://localhost:8080> for a demo page with Sentinel-2 imagery, 3D terrain and a box for your own COG. To use it from a map client, request tiles from any COG on HTTP, S3, GCS or Azure Blob:

```text
http://localhost:8080/cog/tiles/WebMercatorQuad/{z}/{x}/{y}.png?url=s3://your-bucket/your.tif
```

> **Warning**
>
> By default the server opens any `url=` it's given, including local paths. Set [`COGZILLA_ALLOWED_URL_PREFIXES`](https://github.com/moradology/cogzilla/blob/HEAD/docs/configuration.md) before exposing it to the internet.

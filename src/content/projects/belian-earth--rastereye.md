---
repo: "belian-earth/rastereye"
name: "rastereye"
description: "Quick GeoTIFF viewer for VS Code and Positron"
readmeQualityOk: true
url: "https://github.com/belian-earth/rastereye"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [82]
stars: 6
forks: 0
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2026-03-19T14:42:24Z"
lastCommitAt: "2026-12-01T11:59:59Z"
lastReleaseAt: "2026-12-01T11:59:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 59
maintainers: ["h-a-graham", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2870e452e1dc94c2e4f04148bc44807fbf4d4ebbff930280e66b2d8eafddd159/belian-earth/rastereye"
---

# RasterEye

Quick GeoTIFF viewer for VS Code and Positron. Click a `.tif` file, see it on a map.

> Local files only. Powered by [deck.gl-raster](https://github.com/developmentseed/deck.gl-raster), [deck.gl](https://deck.gl), and [MapLibre GL JS](https://maplibre.org).

## Features

- Single band with colormaps (Viridis, Magma, Inferno, Plasma, Turbo, Spectral, and more), chosen by clicking the colour ramp
- 3-band composites (assign any band to R, G, B)
- Auto 2nd/98th percentile stretch; type over either end of the ramp to set it by hand
- Slide or step through the bands; stretch each band on its own or all bands alike, so a stack of years keeps one colour scale (bands named by year default to the latter)
- Scale/offset and band description metadata from GDAL tags
- Base layers: Light, Dark, OpenStreetMap (OpenFreeMap vector tiles, no API key), Satellite (Esri)
- Click any cell for a popup of its values in every band (raw and scaled), with row/col and coordinates
- Opacity slider, collapsible control panel
- Auto CRS reprojection, COG + standard (tiled and stripped) GeoTIFF support
- Palette rasters drawn with their own colour table; LERC, Deflate, LZW and ZSTD compression
-…

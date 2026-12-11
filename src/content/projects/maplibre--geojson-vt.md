---
repo: "maplibre/geojson-vt"
name: "geojson-vt"
description: "Slice GeoJSON into vector tiles on the fly in the browser"
readmeQualityOk: true
url: "https://github.com/maplibre/geojson-vt"
homepage: "http://maplibre.org/geojson-vt/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [86]
stars: 27
forks: 13
openIssues: 0
closedIssues: 11
watchers: 1
contributors: 37
recentReleases: 0
createdAt: "2025-12-13T12:05:04Z"
lastCommitAt: "2026-12-11T19:53:13Z"
lastReleaseAt: "2026-04-12T06:51:11Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 98
undervaluedScore: 67
maintainers: ["dependabot[bot]", "birkskyum", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1bae68a55794534a0e771ca90ff24e5afd66ed13fdb6d7719038d8450d2df100/maplibre/geojson-vt"
fundingLinks: ["GITHUB:https://github.com/maplibre", "OPEN_COLLECTIVE:https://opencollective.com/maplibre"]
---

## geojson-vt &mdash; GeoJSON Vector Tiles

A highly efficient JavaScript library for **slicing GeoJSON data into vector tiles on the fly**,
primarily designed to enable rendering and interacting with large geospatial datasets
on the browser side (without a server).

Created to power GeoJSON in [MapLibre GL JS](https://github.com/maplibre/maplibre-gl-js),
but can be useful in other visualization platforms
like [Leaflet](https://github.com/Leaflet/Leaflet), [OpenLayers](https://openlayers.org/) and [d3](https://github.com/mbostock/d3),
as well as Node.js server applications.

Resulting tiles conform to the JSON equivalent
of the [vector tile specification](https://github.com/mapbox/vector-tile-spec/).
To make data rendering and interaction fast, the tiles are simplified,
retaining the minimum level of detail appropriate for each zoom level
(simplifying shapes, filtering out tiny polygons and polylines).

### Demo

Here's **geojson-vt** action in [MapLibre GL JS](https://github.com/maplibre/maplibre-gl-js),
dynamically loading a 100Mb US zip codes GeoJSON with 5.4 million points:

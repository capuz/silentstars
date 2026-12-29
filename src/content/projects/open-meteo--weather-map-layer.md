---
repo: "open-meteo/weather-map-layer"
name: "weather-map-layer"
description: "Weather Map Layer for MapLibre/Mapbox GL JS powered by Open-Meteo OMfiles"
readmeQualityOk: true
url: "https://github.com/open-meteo/weather-map-layer"
homepage: "https://maps.open-meteo.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["leaflet", "mapbox", "maplibre", "open-meteo", "openlayers", "weather", "weather-map", "cesium"]
stars: 69
forks: 18
openIssues: 7
closedIssues: 105
watchers: 5
contributors: 6
recentReleases: 0
createdAt: "2025-10-10T09:33:31Z"
lastCommitAt: "2026-12-29T15:43:24Z"
lastReleaseAt: "2025-12-22T14:27:41Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 96
undervaluedScore: 54
maintainers: ["vincentvdwal", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd2ad5a23896937ca5cb0f01456071a6fe62fea5de06714c5cdbb58104a0e250/open-meteo/weather-map-layer"
discussionCount: 0
---

# Open-Meteo Weather Map Layer

> **⚠️ Notice**
> This package is still under construction and is not yet fully production-ready.
> API changes may occur and some features might be incomplete.

## Overview

This repository serves as a demonstration of the **Open-Meteo File Protocol** (`om://`) with Mapbox / MapLibre GL JS. The `om://` scheme is a custom [MapLibre protocol](https://maplibre.org/maplibre-gl-js/docs/API/functions/addProtocol/) registered via `addProtocol`. The `.om` files are hosted on an S3 bucket and can be accessed directly through the protocol handler.

The core weather data generation and API is hosted in the [open-meteo/open-meteo](https://github.com/open-meteo/open-meteo) repository.

An interactive demo is available at [maps.open-meteo.com](https://maps.open-meteo.com/).

## Installation

### Node

```bash
npm install @openmeteo/weather-map-layer
```

---
repo: "versatiles-org/orthophotos"
name: "orthophotos"
description: "Processing pipeline and hosting setup for global and regional orthophoto layers."
readmeQualityOk: true
url: "https://github.com/versatiles-org/orthophotos"
homepage: "https://versatiles.org/orthophotos/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
stars: 26
forks: 0
openIssues: 23
closedIssues: 49
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-08-31T08:18:18Z"
lastCommitAt: "2026-12-20T14:46:09Z"
status: "thriving"
tags: ["solo_builder", "funded", "under_pressure"]
healthScore: 92
undervaluedScore: 60
maintainers: ["MichaelKreil", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8a70876d90b261a28df5161155b02f616139bfa0090c990538031c5096e8a5bf/versatiles-org/orthophotos"
fundingLinks: ["GITHUB:https://github.com/versatiles-org"]
---

# Orthophotos

This repository contains scripts and tools to fetch, process, and serve raster tiles generated from orthophotos. It provides automated workflows for downloading raw orthophoto data from European national agencies, processing it into `*.versatiles` containers, and preparing a server to preview them.

## Contents

- **`/src/regions/`**: TypeScript region definitions — each file defines metadata and a pipeline for fetching + converting orthophoto data.
- **`/src/`**: TypeScript source code for the pipeline, utilities, status checking, and server preparation.
- **`/web/`**: HTML and related files used to run a test server that previews all processed orthophoto data.
- **`/data/`**: NUTS TopoJSON reference data for region matching.

## Setup

### Prerequisites

- Node.js >= 22
- External CLI tools: `7z`, `curl`, `gdal_translate`, `gdalbuildvrt`, `ssh`, `unzip`, `versatiles`; for preview and publishing also `ogr2ogr` (part of GDAL)

Install CLI dependencies (macOS or Linux):

```bash
./install-dependencies.sh
```

---
repo: "yashveeeeeeer/india-geodata"
name: "india-geodata"
description: "Download India's open GIS data -- district boundaries, electoral maps, census geometries, shapefiles, GeoJSON and Parquet. Includes India Map Maker: spreadsheet in, state or district map out, no watermark."
readmeQualityOk: true
url: "https://github.com/yashveeeeeeer/india-geodata"
homepage: "https://yashveeeeeeer.github.io/india-geodata/"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["administrative-boundaries", "boundaries", "census", "geodata", "geojson", "geospatial", "gis", "india", "india-map", "nightlights"]
stars: 107
forks: 23
openIssues: 10
closedIssues: 13
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-03-08T04:52:32Z"
lastCommitAt: "2026-12-16T01:05:07Z"
lastReleaseAt: "2026-03-08T05:24:16Z"
status: "thriving"
tags: []
healthScore: 91
undervaluedScore: 39
maintainers: ["yashveeeeeer", "yashveeeeeeer", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5d3c10c077b89ed6d4d0498966bb2feb7c88bb1efa87e95bcb87715b3c10c408/yashveeeeeeer/india-geodata"
discussionCount: 1
---

# India Geodata

Geographic data for India, collected in one place for research, analysis, and mapping.

**[Browse datasets](https://yashveeeeeeer.github.io/india-geodata/) · [Downloads](https://github.com/yashveeeeeeer/india-geodata/releases) · [Tools and projects](https://yashveeeeeeer.github.io/india-geodata/projects/)**

## Get data

Start with the [dataset catalog](https://yashveeeeeeer.github.io/india-geodata/). Choose a dataset, read its coverage and source notes, and download the files you need.

Small files are stored in the [data folders](https://github.com/yashveeeeeeer/india-geodata/tree/main/data). Larger files are available through GitHub Releases. Some datasets link to the original publisher.

With the GitHub CLI, you can download a specific file. For example, to get LGD state boundaries:

```bash
gh release download admin/states \
  --repo yashveeeeeeer/india-geodata \
  --pattern "LGD_States.parquet" \
  --dir downloads/states
```

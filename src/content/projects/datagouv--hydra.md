---
repo: "datagouv/hydra"
name: "hydra"
description: "Async metadata crawler for data.gouv.fr"
readmeQualityOk: true
url: "https://github.com/datagouv/hydra"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["government", "government-data", "open-data"]
stars: 16
forks: 3
openIssues: 11
closedIssues: 68
watchers: 4
contributors: 15
recentReleases: 0
createdAt: "2022-03-17T16:32:12Z"
lastCommitAt: "2026-12-14T09:05:42Z"
lastReleaseAt: "2026-05-05T14:07:47Z"
status: "thriving"
tags: []
healthScore: 92
undervaluedScore: 65
maintainers: ["bolinocroustibat", "ThibaudDauce", "maudetes"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c256c452473f0899844f573b05921c09762cd4fef48617727b09997ca810a59/datagouv/hydra"
---

# udata-hydra

`udata-hydra` is an async metadata crawler for [data.gouv.fr](https://www.data.gouv.fr).

URLs are crawled via _aiohttp_, catalog and crawled metadata are stored in a _PostgreSQL_ database.

Since it's called _hydra_, it also has mythical powers embedded:
- analyse remote resource metadata over time to detect changes in the smartest way possible
- if the remote resource is tabular (csv or excel-like), convert it to a PostgreSQL table, ready for APIfication, and to parquet to offer another distribution of the data
- if the remote resource is a geojson, convert it to PMTiles to offer another distribution of the data
- if the remote resource is parquet, ingest it into a PostgreSQL table for API exposition (similarly to csv/excel resources)
- if the remote resource is an OGC service (WFS or WMS), fetch capabilities and extract layer metadata
- probe CORS headers on external resources during crawling
- send crawl and analysis info to a udata instance

## 🏗️ Architecture schema

The architecture for the full workflow is the following:

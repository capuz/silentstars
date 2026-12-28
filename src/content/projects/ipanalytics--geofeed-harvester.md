---
repo: "ipanalytics/GeoFeed-Harvester"
name: "GeoFeed-Harvester"
description: "GeoFeed Harvester discovers RFC 8805 geofeed files from public RIR data, downloads them, validates every row, adds provenance, checks BGP visibility in bulk, and publishes a clean dataset that can be consumed by GeoForge, MMDB builders, fraud systems, routing tools, and research pipelines."
readmeQualityOk: true
url: "https://github.com/ipanalytics/GeoFeed-Harvester"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["afrinic", "apnic", "arin", "bgp", "geofeed", "geoip", "ip-address", "ip-geolocation", "lacnic", "open-data"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-23T09:16:50Z"
lastCommitAt: "2026-12-28T12:16:44Z"
lastReleaseAt: "2026-09-12T08:03:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 55
maintainers: ["github-actions[bot]", "ipanalytics"]
openGraphImageUrl: "https://opengraph.githubassets.com/3374f0ce17ae2738e8a29ea5beeec6a22ac04e4259ed257d937500161922d949/ipanalytics/GeoFeed-Harvester"
---

# GeoFeed Harvester

_Русская версия: [README.ru.md](https://github.com/ipanalytics/GeoFeed-Harvester/blob/HEAD/README.ru.md)_

Daily first-party IP geolocation from public geofeeds.

GeoFeed Harvester discovers RFC 8805 geofeed files from public RIR data,
downloads them, validates every row, adds provenance, checks BGP visibility in
bulk, and publishes a clean dataset that can be consumed by GeoForge, MMDB
builders, fraud systems, routing tools, and research pipelines.

The goal is simple: use operator-published geolocation at the source instead of
repackaging opaque commercial GeoIP databases.

## Latest Run

- Generated at: `2026-12-28T12:16:30+00:00`
- Valid rows: `643,638`
- Raw rows: `712,901`
- Unique prefixes: `643,638`
- Unique geofeed URLs: `4,423`
- Countries: `281`
- Failed geofeed fetches: `1,817`
- Added / removed / changed prefixes: `1,098` / `743` / `5,930`
- CSV gzip size: `4.9 MB`
- JSONL gzip size: `6.2 MB`
- Parquet size: `3.4 MB`

## What It Produces

Every run writes:

```text
dist/geofeed.csv
dist/geofeed.jsonl
dist/changelog.md
```

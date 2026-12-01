---
repo: "taylor-geospatial/s2-stac-geoparquet"
name: "s2-stac-geoparquet"
description: "Portolan Catalog with a STAC-GeoParquet dataset of all Sentinel-2 captures, via AWS Earth Search API"
readmeQualityOk: true
url: "https://github.com/taylor-geospatial/s2-stac-geoparquet"
homepage: "https://research.taylorgeospatial.org/s2-stac-geoparquet/"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [67, 23]
stars: 54
forks: 5
openIssues: 14
closedIssues: 4
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2026-09-15T20:15:52Z"
lastCommitAt: "2026-12-01T09:03:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 31
maintainers: ["cholmes"]
openGraphImageUrl: "https://opengraph.githubassets.com/b7356eb35452299c220e323275030c849dc2932534576a60aecb5453f44d586d/taylor-geospatial/s2-stac-geoparquet"
---

# Sentinel-2 L2A STAC-GeoParquet mirror

Every Sentinel-2 L2A scene that AWS Earth Search indexes, republished as a
[Portolan](https://www.portolan-sdi.org/) catalog of partitioned
STAC-GeoParquet you query in place. The collection `sentinel-2-c1-l2a` indexes
**30,396,466 scenes from October 2015 onward**, and `sentinel-2-l2a` indexes
**51,279,608 from November 2016**. Both refresh daily.

A row is one scene. It states the footprint, the acquisition time, the MGRS
tile, the cloud cover, the scene-classification percentages and the complete
upstream `assets` object, so a scene's Cloud-Optimized GeoTIFF URLs sit in the
row that describes it.

The imagery stays on AWS in public buckets. This catalog publishes the item
index and a small set of MGRS-tile aggregates, with **no API in front of it**.
A client filters the whole archive with HTTP range reads against a public
bucket, without a key and without a server.

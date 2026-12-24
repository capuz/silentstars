---
repo: "mapsmith-ai/MapSmith"
name: "MapSmith"
description: "An MCP server that turns a question about your data into a multi-step GIS analysis, run by deterministic engines, with a lineage manifest beside every output."
readmeQualityOk: true
url: "https://github.com/mapsmith-ai/MapSmith"
homepage: "https://mapsmith.dev"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["geoprocessing", "geospatial", "gis", "mcp", "provenance", "duckdb", "gdal", "geopandas", "geoparquet", "lineage"]
stars: 6
forks: 0
openIssues: 3
closedIssues: 28
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-08-18T12:50:15Z"
lastCommitAt: "2026-12-24T10:45:15Z"
lastReleaseAt: "2026-09-26T16:17:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 65
maintainers: ["mapsmith-ai"]
openGraphImageUrl: "https://opengraph.githubassets.com/da287332d3f3c62d84750d261b48edcd2edd364d5dbb9491606db57166e1e8ff/mapsmith-ai/MapSmith"
discussionCount: 1
---

# MapSmith

**Ask a question about your data. Get an analysis — and the record that proves it.**

Most GIS servers hand an agent a tool to run. MapSmith takes the question, works out the
*analysis* — usually several operations, in an order that has to be right — validates the
plan before a single file is touched, runs it, and leaves a record of every step — which
bytes went in, with which parameters and CRS decisions, and which checks ran — that somebody
else can read afterwards and rerun to confirm.

### Try it

Point any MCP client at MapSmith ([one JSON block](#quickstart)) and ask, in your own words:

> Which parcels lie within 1.5 km of the river and sit at 120 m or lower? Give me the mean
> elevation and the ground area of each.

---
repo: "OpenConditions/openconditions"
name: "openconditions"
description: "OpenConditions — open, federated live-conditions data commons."
readmeQualityOk: true
url: "https://github.com/OpenConditions/openconditions"
homepage: "https://openconditions.org"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["data-commons", "datex-ii", "geospatial", "gtfs-realtime", "open-data", "open511", "openstreetmap", "road-conditions", "traffic", "traffic-data"]
stars: 5
forks: 1
openIssues: 16
closedIssues: 40
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-06-21T12:54:52Z"
lastCommitAt: "2026-12-29T11:21:18Z"
lastReleaseAt: "2026-06-29T17:03:26Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 93
undervaluedScore: 58
maintainers: ["Medformatik", "juherr", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/22f567a515e586551d4c853d341574c05f351d7fe329f8385ee08dc4c57d0b5d/OpenConditions/openconditions"
discussionCount: 2
---

# OpenConditions

> Open, federated, self-hostable **live-conditions data commons** — the dynamic layer that complements
> OpenStreetMap's static map: road incidents, roadworks, closures, hazards, and congestion today; transit
> occupancy, place busyness, and a crowd-sourced reporting layer later.

OpenConditions aggregates public road-condition feeds into one canonical model, stores them in PostGIS, and
re-emits them in the standard wire formats the wider ecosystem already speaks. Its reference consumer is
[OpenMapX](https://openmapx.com) — the hungry first-party consumer every prior project in this space lacked —
but the data and the libraries are designed to be reused anywhere.

## Status

Road domain, v0.1:

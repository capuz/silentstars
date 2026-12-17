---
repo: "tapstate/tapstate"
name: "tapstate"
description: "Open-source unified operational data engine: turn database changes into live, application-ready state. Capture. Transform. Serve. One deployable."
readmeQualityOk: true
url: "https://github.com/tapstate/tapstate"
homepage: "https://tapstate.dev"
language: "Java"
languages: ["Java"]
languagePcts: [97]
stars: 56
forks: 7
openIssues: 209
closedIssues: 818
watchers: 1
contributors: 10
recentReleases: 0
createdAt: "2026-07-11T02:34:04Z"
lastCommitAt: "2026-12-17T10:01:43Z"
lastReleaseAt: "2026-09-06T00:25:20Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 37
maintainers: ["feynmx", "ply0011", "HarsenLin"]
openGraphImageUrl: "https://opengraph.githubassets.com/c22de7f4af495fceddfad5b0c24e7c6f4e1cffc08f69c95e14b9ef727e7f7242/tapstate/tapstate"
discussionCount: 0
---

# Tapstate

Tapstate is an open-source operational data engine for building and maintaining live views of data across multiple databases.

For example, you have orders in MySQL, shipments in PostgreSQL, and you want a MongoDB collection where each order document contains its shipment details. Tapstate builds these documents and keeps them updated as the underlying data changes.

It handles the initial load, change data capture (CDC), incremental transformations and writes to the target database. You don't need to set up Kafka or Flink for this.

[Quickstart](#try-it-in-minutes) · [Cloud](https://cloud.tapstate.com) · [Documentation](https://tapstate.dev/docs)

MongoDB is currently the supported state store. Applications can query the resulting collections directly. The serving interfaces shown in the diagram are conceptual; dedicated state APIs and push delivery are not yet available.

## Try it in minutes

### Local installation

**Requirements:** Docker with Compose and `jq`.

Run from an empty directory:

```sh
curl -fsSL https://install.tapstate.dev/demo | sh
```

This starts Tapstate, MySQL, PostgreSQL and MongoDB with a preconfigured pipeline and sample data.

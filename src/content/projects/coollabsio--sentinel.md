---
repo: "coollabsio/sentinel"
name: "sentinel"
description: "Coolify's Server Metrics and Traffic Analytics Service"
readmeQualityOk: true
url: "https://github.com/coollabsio/sentinel"
homepage: "https://coolify.io"
language: "Rust"
languages: ["Rust", "Go"]
languagePcts: [50, 47]
topics: ["coolify", "rust"]
stars: 178
forks: 21
openIssues: 0
closedIssues: 14
watchers: 3
contributors: 9
recentReleases: 0
createdAt: "2024-05-07T10:41:07Z"
lastCommitAt: "2026-12-14T09:34:57Z"
lastReleaseAt: "2024-06-20T08:42:14Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 99
undervaluedScore: 45
maintainers: ["andrasbacsai"]
openGraphImageUrl: "https://opengraph.githubassets.com/ef300701f741fa579bcd4aa896e865871a893cc039e914d25191f5a956b5ce1e/coollabsio/sentinel"
fundingLinks: ["GITHUB:https://github.com/coollabsio", "OPEN_COLLECTIVE:https://opencollective.com/coollabsio"]
---

# Sentinel

An API for gathering Linux server / Docker Engine metrics.

> It is used in [coolify.io](https://coolify.io).

## Features

- Host metrics: CPU, memory, load average, network, and disk usage
- Docker container metrics: CPU, memory, network, and disk (volume and bind mount sizes)
- Historical metrics storage in SQLite, with history queries bucketed to a requested resolution
- REST API for querying current and historical metrics (described in [openapi.json](https://github.com/coollabsio/sentinel/blob/HEAD/openapi.json))
- Configurable data retention
- Push metrics to external endpoints
- Debug mode with verbose logging and a database statistics endpoint
- Optional on-box web/traffic analytics computed from the reverse-proxy access log (see [Traffic Analytics](#traffic-analytics))

## Quick Start

### Prerequisites

- Go 1.27 (for development). `go.mod` pins the `go1.27.5` toolchain, and the `go` command downloads it when your local Go is older
- [just](https://just.systems) (optional, for the development recipes)
- Docker Engine, or Podman with its Docker-compatible socket (for container metrics)
- Linux environment (production deployment)

---
repo: "imusmanmalik/cloudnative-pg-timescaledb-postgis-containers"
name: "cloudnative-pg-timescaledb-postgis-containers"
description: "CloudNativePG operand images for PostgreSQL with TimescaleDB, TimescaleDB Toolkit, PostGIS and pgRouting. Signed, amd64 and arm64, rebuilt weekly."
readmeQualityOk: true
url: "https://github.com/imusmanmalik/cloudnative-pg-timescaledb-postgis-containers"
language: "HCL"
languages: ["HCL", "PLpgSQL"]
languagePcts: [49, 28]
topics: ["container-image", "postgis", "postgres", "postgresql", "timescale", "timescaledb", "cloudnative-pg", "cnpg", "cloudnativepg", "image"]
stars: 70
forks: 17
openIssues: 1
closedIssues: 17
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2023-03-01T12:32:21Z"
lastCommitAt: "2026-12-22T20:19:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 48
maintainers: ["imusmanmalik", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/18f95016cfe359762a38ee37b81fb7cbe9ea81c1d61f072ce5a62483eea81070/imusmanmalik/cloudnative-pg-timescaledb-postgis-containers"
discussionCount: 0
---

# TimescaleDB + PostGIS containers for CloudNativePG

Operand images for [CloudNativePG](https://cloudnative-pg.io) with **TimescaleDB**, **TimescaleDB Toolkit**, **PostGIS** and **pgRouting** added to the official CloudNativePG PostgreSQL images.

The images use the same [Docker Bake](https://docs.docker.com/build/bake/) setup that CloudNativePG uses for its own operands. Each image is the upstream `ghcr.io/cloudnative-pg/postgresql` base plus one extension layer. Every published image gets an SBOM, provenance and a cosign signature.

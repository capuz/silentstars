---
repo: "altessa-s/go-atlas"
name: "go-atlas"
description: "Modular Go 1.25+ framework for building scalable microservices. Covers the full stack: transport (gRPC, HTTP, NATS), observability (OpenTelemetry, Prometheus, slog), data layer (MongoDB, Redis, distributed locks, leader election, rate limiting), auth (OIDC, OPA), secrets (Vault, GCP), config loading, and codegen tools."
readmeQualityOk: true
url: "https://github.com/altessa-s/go-atlas"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["distributed-systems", "go", "go-framework", "go-microservice", "golang", "golang-library", "microservices"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-02-23T08:28:22Z"
lastCommitAt: "2026-12-17T08:06:15Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 59
maintainers: ["dm-swift", "dmit-4884", "adobkin"]
openGraphImageUrl: "https://opengraph.githubassets.com/ac414ef7c7d61c2d9a81dcb93451edcdf14b1e364f0245715bdab1dbe5705a70/altessa-s/go-atlas"
discussionCount: 0
---

# go-atlas

Production-ready Go building blocks for distributed systems — transport, caching, observability, auth, secrets, and more.

## Overview

go-atlas is a modular Go toolkit for distributed services. Each package is usable on its own and covers one concern: transport (HTTP, gRPC, NATS),
caching, observability, authentication, secret management, configuration, and domain utilities.

Every major component is defined by an interface, implementations are injected via functional options, and unset dependencies default to safe no-ops.
Import the packages you need; applications own construction and lifecycle. See the [architecture](https://github.com/altessa-s/go-atlas/blob/HEAD/docs/architecture.md) for dependency and state
ownership contracts.

> **History.** go-atlas started in 2022 as an internal company project and ran in production for several years before it was extracted and open-sourced
> on GitHub. As a result, the public git history begins at the point of import rather than at the project's actual inception.

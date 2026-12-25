---
repo: "Spooled-Cloud/spooled-sdk-go"
name: "spooled-sdk-go"
description: "Official Go SDK for Spooled. Idiomatic Go with interfaces, generics,  context propagation, connection pooling, benchmarks included."
readmeQualityOk: true
url: "https://github.com/Spooled-Cloud/spooled-sdk-go"
homepage: "https://spooled.cloud"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["client-library", "go", "golang", "grpc", "high-performance", "sdk", "webhook"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-12-09T16:17:57Z"
lastCommitAt: "2026-12-25T10:54:55Z"
lastReleaseAt: "2026-05-05T20:40:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 63
maintainers: ["ysalitrynskyi"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1113179376/195a6651-09a7-4eed-b1c8-4cbb369ed195"
---

# Spooled Go SDK

Official Go SDK for [Spooled Cloud](https://spooled.cloud) — a modern, scalable job queue and task scheduler.

[**Live Demo (SpriteForge)**](https://example.spooled.cloud) • [Documentation](https://spooled.cloud/docs)

## Features

- **Idiomatic Go API** with functional options pattern
- **Full API Coverage** — A method for every endpoint of the Spooled API
- **Type Safety** — Strongly typed requests and responses
- **Context Support** — Full `context.Context` propagation
- **Automatic Retries** — Exponential backoff with jitter
- **Circuit Breaker** — Fault tolerance for unreliable networks
- **Worker Runtime** — Process jobs with concurrent workers
- **Real-time Events** — WebSocket and SSE support
- **gRPC Support** — High-performance streaming client
- **Workflow DAGs** — Complex job dependencies
- **Automatic JWT Refresh** — Single-flight token refresh

## Installation

```bash
go get github.com/spooled-cloud/spooled-sdk-go/spooled@latest
go mod tidy
```

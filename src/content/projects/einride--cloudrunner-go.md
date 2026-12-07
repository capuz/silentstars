---
repo: "einride/cloudrunner-go"
name: "cloudrunner-go"
description: "☁️🏃 Get up and running with Go on Google Cloud."
readmeQualityOk: true
url: "https://github.com/einride/cloudrunner-go"
homepage: "https://pkg.go.dev/go.einride.tech/cloudrunner"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["golang", "go", "grpc", "microservices", "protobuf", "cloud-run", "google-cloud", "google-cloud-platform", "cloud-functions"]
stars: 49
forks: 4
openIssues: 0
closedIssues: 3
watchers: 4
contributors: 28
recentReleases: 0
createdAt: "2021-07-11T13:16:45Z"
lastCommitAt: "2026-12-07T09:31:19Z"
lastReleaseAt: "2021-08-06T09:30:36Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 92
undervaluedScore: 52
maintainers: ["fredrikaverpil", "dependabot[bot]", "alethenorio"]
openGraphImageUrl: "https://opengraph.githubassets.com/bb1216e0e427354c2a8bc9f06eb1fa0e70c69c921689d4ae4450518a203cc31f/einride/cloudrunner-go"
---

# Cloud Runner

Get up and running with [Go](https://golang.org/) and [gRPC](https://grpc.io) on
[Google Cloud Platform](https://cloud.google.com/), with this lightweight,
opinionated, batteries-included service SDK.

## Features

Run your application with [`cloudrunner.Run`](https://github.com/einride/cloudrunner-go/blob/HEAD/run.go), and you get:

- Logging integrated with [Cloud Logging](https://cloud.google.com/logging)
  using [Zap](https://go.uber.org/zap).
- Tracing integrated with [Cloud Trace](https://cloud.google.com/trace)
  using[OpenTelemetry Go](https://go.opentelemetry.io/otel).
- Metrics integrated with
  [Cloud Monitoring](https://cloud.google.com/monitoring)
  using[OpenTelemetry Go](https://go.opentelemetry.io/otel).
- Profiling integrated with [Cloud Profiler](https://cloud.google.com/profiler)
  using the [Google Cloud Go SDK](https://cloud.google.com/go).

To help you build gRPC microservices, you also get:

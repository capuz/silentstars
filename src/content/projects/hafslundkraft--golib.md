---
repo: "hafslundkraft/golib"
name: "golib"
description: "A collection of Hafslund Go libraries"
readmeQualityOk: true
url: "https://github.com/hafslundkraft/golib"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 6
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 9
recentReleases: 1
createdAt: "2025-10-06T07:28:50Z"
lastCommitAt: "2026-12-14T08:41:56Z"
lastReleaseAt: "2026-11-11T12:46:57Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 97
undervaluedScore: 87
maintainers: ["dependabot[bot]", "eigilhs", "DharshiniComputas"]
openGraphImageUrl: "https://opengraph.githubassets.com/224a128210e70217160e5df82d18db7a13b0fc24a626617b181f562c3dd89be2/hafslundkraft/golib"
---

# Golib

A collection of Hafslund Go libraries.

## Available Packages

- **[database](https://github.com/hafslundkraft/golib/blob/HEAD/database)** - PostgreSQL connectivity with OAuth token authentication and transaction retry helpers
- **[identity](https://github.com/hafslundkraft/golib/blob/HEAD/identity)** - Support for fetching OAuth tokens based on K8s service account identity
- **[kafkarator](https://github.com/hafslundkraft/golib/blob/HEAD/kafkarator)** - Reading/writing messages from Kafka topics, integrated with *telemetry*
- **[telemetry](https://github.com/hafslundkraft/golib/blob/HEAD/telemetry)** - OpenTelemetry integration providing logging, metrics, and tracing capabilities

## Examples

See the **[examples/](https://github.com/hafslundkraft/golib/blob/HEAD/examples)** directory for runnable demonstrations of the kafkarator and telemetry features.

## Development

This repository uses a Makefile to run common tasks across all modules:

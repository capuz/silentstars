---
repo: "SigNoz/foundry"
name: "foundry"
description: "Foundry is a centralized hub for SigNoz installation configurations and deployments: integrations for install. Select yours, configure, and run SigNoz."
readmeQualityOk: true
url: "https://github.com/SigNoz/foundry"
language: "Go"
languages: ["Go", "Go Template"]
languagePcts: [68, 29]
stars: 78
forks: 20
openIssues: 17
closedIssues: 14
watchers: 0
contributors: 18
recentReleases: 0
createdAt: "2025-09-03T12:14:54Z"
lastCommitAt: "2026-12-19T16:48:59Z"
lastReleaseAt: "2026-03-27T11:35:17Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 85
undervaluedScore: 42
maintainers: ["Nageshbansal", "dependabot[bot]", "swapnil-signoz"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1049730290/272240ab-688f-4006-8080-66750c63b076"
discussionCount: 0
---

## Overview

`foundryctl` deploys what each document in a YAML file called a casting describes: an `Installation` installs [SigNoz](https://signoz.io), a `CollectionAgent` collects telemetry for SigNoz, and an `Infrastructure` provisions the infrastructure SigNoz runs on. Foundry writes the platform's own files (a Compose file, Helm values, Kustomize manifests, systemd units or Terraform) and deploys them with the platform's own tools.

## Kinds

Each document in a casting has a `kind`. Its `spec.deployment` sets where the document is deployed, with the `platform`, `mode` and `flavor` fields.

### Installation

An `Installation` deploys SigNoz and the components under its `spec`: `telemetrystore` (ClickHouse), `telemetrykeeper` (ClickHouse Keeper or ZooKeeper), `metastore` (PostgreSQL or SQLite), `signoz`, `ingester` (SigNoz OTel Collector) and, optionally, `mcp` (SigNoz MCP server).

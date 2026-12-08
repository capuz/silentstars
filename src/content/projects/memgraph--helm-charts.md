---
repo: "memgraph/helm-charts"
name: "helm-charts"
description: "Helm charts for deploying Memgraph, an open-source in-memory graph database."
readmeQualityOk: true
url: "https://github.com/memgraph/helm-charts"
homepage: "https://memgraph.github.io/helm-charts/"
language: "Go Template"
languages: ["Go Template", "Shell"]
languagePcts: [59, 28]
stars: 29
forks: 26
openIssues: 3
closedIssues: 64
watchers: 5
contributors: 24
recentReleases: 0
createdAt: "2023-07-17T11:47:11Z"
lastCommitAt: "2026-12-08T18:01:40Z"
lastReleaseAt: "2024-07-29T13:53:50Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 94
undervaluedScore: 64
maintainers: ["mattkjames7", "as51340", "colinbarry"]
openGraphImageUrl: "https://opengraph.githubassets.com/9fa399ca4ee265fce3f8fec4c2d10d47bc30d3f617bf2fb75add94bd4f24cb9f/memgraph/helm-charts"
---

# Memgraph Helm Charts

Welcome to the Memgraph Helm Charts repository. This repository provides Helm charts for deploying Memgraph, an open-source in-memory graph database.

## Available charts
- [**Memgraph standalone**](#memgraph-standalone)
- [**Memgraph Lab**](#memgraph-lab)
- [**Memgraph high availability**](#memgraph-high-availability)

## Prerequisites
Helm version 3 or above installed.

## Add the Helm repository
Add the Memgraph Helm chart repository to your local Helm setup by running the following command:

```
helm repo add memgraph https://memgraph.github.io/helm-charts
```

## Update the repository
Make sure to update the repository to fetch the latest Helm charts available:

```
helm repo update
```

## Memgraph standalone
Deploys standalone Memgraph.
For detailed information and usage instructions, please refer to the [chart's individual README file](https://github.com/memgraph/helm-charts/blob/HEAD/charts/memgraph/README.md).

To install the Memgraph standalone chart, run the following command:

```
helm install my-release memgraph/memgraph
```
Replace `my-release` with a name of your choice for the release.

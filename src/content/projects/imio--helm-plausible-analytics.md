---
repo: "IMIO/helm-plausible-analytics"
name: "helm-plausible-analytics"
description: "Helm Chart for Plausible Analytics"
readmeQualityOk: true
url: "https://github.com/IMIO/helm-plausible-analytics"
language: "Go Template"
languages: ["Go Template", "Shell"]
languagePcts: [64, 30]
topics: ["helm", "helm-chart", "kubernetes", "plausible-analytics", "devops"]
stars: 31
forks: 14
openIssues: 0
closedIssues: 18
watchers: 0
contributors: 18
recentReleases: 0
createdAt: "2023-08-18T13:57:37Z"
lastCommitAt: "2026-12-21T14:40:01Z"
lastReleaseAt: "2024-01-29T12:36:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 41
maintainers: ["alexnuttinck"]
openGraphImageUrl: "https://opengraph.githubassets.com/e4ede09c24b99450769de96ef6c92625d15e380f6feefae353f43fd8691398ee/IMIO/helm-plausible-analytics"
---

# Helm Chart for Plausible Analytics
 

## Introduction

This [Helm](https://helm.sh/) chart installs `Plausible Analytics` in a [Kubernetes](https://kubernetes.io/) cluster. 

## Prerequisites

> **Note**
>
> The bundled PostgreSQL and ClickHouse are meant for development and testing. For production environments, it is recommended to use [CloudNativePG](https://github.com/cloudnative-pg/cloudnative-pg) for PostgreSQL and the [Altinity Kubernetes Operator for ClickHouse](https://github.com/Altinity/clickhouse-operator) for ClickHouse, and to point the chart to them (see [External databases](#external-databases)).

- Kubernetes cluster 1.25+
- Helm 3.8.0+
- PV provisioner support in the underlying infrastructure (Optional)
- PostgreSQL (Optional, installed by this chart with the [CloudPirates `postgres`](https://github.com/CloudPirates-io/helm-charts/tree/main/charts/postgres) chart and the official PostgreSQL 17 image)
- ClickHouse (Optional, installed by this chart from the official `clickhouse/clickhouse-server` image, with the [Plausible CE configuration](https://github.com/plausible/community-edition/tree/main/clickhouse))

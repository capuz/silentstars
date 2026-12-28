---
repo: "apache/doris-operator"
name: "doris-operator"
description: "Doris kubernetes operator"
readmeQualityOk: true
url: "https://github.com/apache/doris-operator"
language: "Go"
languages: ["Go"]
languagePcts: [94]
stars: 141
forks: 83
openIssues: 3
closedIssues: 166
watchers: 37
contributors: 56
recentReleases: 0
createdAt: "2023-07-05T03:25:30Z"
lastCommitAt: "2026-12-28T14:39:48Z"
lastReleaseAt: "2024-04-16T09:12:17Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 98
undervaluedScore: 47
maintainers: ["xxiao2018", "Al-assad", "morningman"]
openGraphImageUrl: "https://opengraph.githubassets.com/06acedb0f709304eebf0cc05e5f8cbd26b0b2e849000b3806e6078c06e502865/apache/doris-operator"
discussionCount: 4
---

# doris-operator

Doris Operator creates, configures and manages Apache Doris clusters on Kubernetes.
Use a `DorisCluster` resource for integrated storage and compute, or a
`DorisDisaggregatedCluster` resource for separate storage and compute.

## Features

- Deploy and scale frontends (FEs), backends (BEs), compute nodes (CNs) and Brokers.
- Manage the Meta Service and compute groups in disaggregated clusters.
- Customize [persistent storage and configuration](https://github.com/apache/doris-operator/blob/HEAD/doc/operation/persistent_volume.md) for each component.
- Mount Kerberos configuration and keytabs with `spec.kerberosInfo`.
- Coordinate [rolling image upgrades](https://github.com/apache/doris-operator/blob/HEAD/doc/operation/upgrade_order.md) across components.
- [Debug a container](https://github.com/apache/doris-operator/blob/HEAD/doc/operation/doris_debug_crashloopbackoff.md) when a Doris process fails to start.

## Requirements

- Kubernetes 1.23 or later. On OpenShift, 4.11 or later.
- Helm 3.11.3 or later if you install with the charts.
- At least 8 CPU cores and 8 GB of memory for FE and BE startup.

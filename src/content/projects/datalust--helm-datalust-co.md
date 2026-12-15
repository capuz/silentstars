---
repo: "datalust/helm.datalust.co"
name: "helm.datalust.co"
description: "Helm charts hosted on helm.datalust.co"
readmeQualityOk: true
url: "https://github.com/datalust/helm.datalust.co"
language: "Mustache"
languages: ["Mustache"]
languagePcts: [100]
stars: 13
forks: 19
openIssues: 12
closedIssues: 19
watchers: 2
contributors: 15
recentReleases: 0
createdAt: "2020-12-16T10:51:43Z"
lastCommitAt: "2026-12-15T09:52:57Z"
lastReleaseAt: "2021-11-16T05:40:19Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 67
undervaluedScore: 51
maintainers: ["KodrAus", "amannix-ro", "Suiram1701"]
openGraphImageUrl: "https://opengraph.githubassets.com/60449f3c8d81683d6eed74c60a46ec7bb22981b49e955033f47f16cfa43c171d/datalust/helm.datalust.co"
---

# Datalust Helm charts

[Helm is a package manager for Kubernetes](https://helm.sh/). This repository contains the officially supported Helm chart
for [Seq](https://datalust.co/seq), a search and analysis server for logs, traces, and metrics.

**For details of how to get started with Seq in Kubernetes, check out [the documentation](https://docs.datalust.co/docs/using-helm).**

Also see the `samples` directory here for a practical walkthrough.

## Testing

CI lints and installs the chart with [chart-testing](https://github.com/helm/chart-testing) (`ct`) on [kind](https://kind.sigs.k8s.io/) clusters.
To run the same checks locally, install `helm`, `kubectl`, `kind`, `ct`, `yamllint` and `yamale`, then from the repository root:

```bash
kind create cluster --name chart-testing
ct lint --config ct.yaml       # lints the chart with each charts/seq/ci/*-values.yaml file
ct install --config ct.yaml    # installs each of those cases and runs `helm test`
scripts/check-renders.sh       # validates renders of those cases and test/render/*-values.yaml against the cluster
```

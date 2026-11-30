---
repo: "werf/nelm-operator"
name: "nelm-operator"
description: "Kubernetes operator that deploys Helm charts with Nelm, the Helm 4 alternative behind werf"
readmeQualityOk: true
url: "https://github.com/werf/nelm-operator"
language: "Go"
languages: ["Go"]
languagePcts: [88]
topics: ["gitops", "helm", "helm-charts", "kubernetes", "kubernetes-operator", "nelm", "operator", "werf"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 8
recentReleases: 2
createdAt: "2025-12-12T12:49:11Z"
lastCommitAt: "2026-11-30T15:18:58Z"
lastReleaseAt: "2026-10-09T23:37:16Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 87
undervaluedScore: 80
maintainers: ["ilya-lesikov", "drey", "dmmordvi"]
openGraphImageUrl: "https://opengraph.githubassets.com/1c3306cfacf4982f8ff522f2d791f423317cd98c4151fe1568475d058d712ed2/werf/nelm-operator"
---

# nelm-operator

**nelm-operator** is a Kubernetes operator that continuously deploys Helm Charts
using [Nelm](https://github.com/werf/nelm), a Helm 4 alternative and the
deployment engine of [werf](https://github.com/werf/werf). You declare a
`Release` custom resource, and the operator installs the chart, keeps it in the
declared state, and uninstalls it when the `Release` is deleted.

Charts are fetched by the [Flux source-controller](https://fluxcd.io/flux/components/source/),
so a chart can come from a Helm repository, an OCI registry, a Git repository or
an S3-compatible bucket. If you already run Flux, the operator reuses its
source-controller.

## Install

Get the [Nelm CLI](https://github.com/werf/nelm#install), then check whether the
cluster already runs a Flux source-controller, for example as part of Flux:

```sh
kubectl get deployments --all-namespaces | grep source-controller
```

### Cluster without a source-controller

Install the operator together with its own source-controller:

```sh
nelm release install -n nelm-operator -r nelm-operator \
  oci://registry.werf.io/charts/nelm-operator/nelm-operator \
  --set installFluxSourceController=true
```

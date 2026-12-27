---
repo: "kubevirt/kubevirt-observability-controller"
name: "kubevirt-observability-controller"
description: "A Kubernetes controller that externalizes KubeVirt monitoring, metrics, recording rules, and alerts, into a standalone operator, decoupled from the main KubeVirt deployment."
readmeQualityOk: true
url: "https://github.com/kubevirt/kubevirt-observability-controller"
language: "Go"
languages: ["Go"]
languagePcts: [95]
stars: 7
forks: 11
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 59
recentReleases: 3
createdAt: "2026-06-17T12:05:57Z"
lastCommitAt: "2026-12-27T15:41:35Z"
lastReleaseAt: "2026-11-18T12:13:39Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 74
undervaluedScore: 62
maintainers: ["machadovilaca", "sradco", "avlitman"]
openGraphImageUrl: "https://opengraph.githubassets.com/5026bfcb6473c402d2599e307c85e6608684283c3d343f5bb19b154bce587614/kubevirt/kubevirt-observability-controller"
---

# kubevirt-observability-controller

A Kubernetes controller that externalizes KubeVirt monitoring, metrics,
recording rules, and alerts, into a standalone operator, decoupled from the main
KubeVirt deployment.

## Overview

The controller watches KubeVirt resources (VirtualMachine,
VirtualMachineInstance, migrations, snapshots, restores, exports, clones,
pools, and instance types) and exposes Prometheus metrics about them. It also
reconciles Prometheus Operator resources (PrometheusRule, ServiceMonitor) so
Prometheus can scrape those metrics and evaluate alerting/recording rules.

## Prerequisites

- Kubernetes cluster (v1.26+) with KubeVirt installed
- `kubectl` configured to access the cluster
- Container build tool (`docker` or `podman`)
- prometheus-operator CRDs installed (for PrometheusRule and ServiceMonitor)

## Quick Start

Build and push the image:

```sh
IMG=<your-registry>/virt-observability-controller:latest
make docker-build docker-push IMG=$IMG
```

Deploy to the cluster:

```sh
make deploy IMG=$IMG
```

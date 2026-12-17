---
repo: "uozalp/kangal-patch"
name: "kangal-patch"
description: "Automates rolling upgrades of Talos Linux nodes in Kubernetes clusters."
readmeQualityOk: true
url: "https://github.com/uozalp/kangal-patch"
homepage: "https://kangalpatch.ozalp.dk/"
language: "Go"
languages: ["Go"]
languagePcts: [87]
topics: ["go", "golang", "k8s", "kubernetes", "talos"]
stars: 17
forks: 0
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 4
createdAt: "2025-12-29T22:21:41Z"
lastCommitAt: "2026-12-17T10:19:06Z"
lastReleaseAt: "2026-12-16T13:22:17Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 97
undervaluedScore: 71
maintainers: ["uozalp", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d1015c62e169c8f5ddc9e248daf2710dff4d9728c070a768c32c7109b6bdc7b5/uozalp/kangal-patch"
---

---

## Overview

KangalPatch automates rolling upgrades of Talos Linux nodes and the Kubernetes components running
on them. For every node it handles draining, the OS upgrade, the reboot and the readiness checks,
while respecting PodDisruptionBudgets and the failure thresholds you configure.

You describe the desired state in a `PatchPlan`; the operator works out which nodes are affected,
runs preflight checks, and rolls the change out group by group.

## Features

- **Rolling Talos OS upgrades** with per-group concurrency limits
- **Kubernetes version upgrades** (kubelet, control plane static pods, kube-proxy) without reboots
- **Rollout groups and ordering** to patch databases, GPU nodes, workers and control plane in the order you choose
- **Safe draining** with PodDisruptionBudget enforcement
- **Preflight checks** that block a rollout before any node is touched
- **Health gate** before drain and after reboot: Node and Talos ready, etcd membership complete, control plane one at a time
- **Custom health checks** in CEL that hold the rollout until anything in the cluster is healthy
- **Volume detach wait** after drain, so no PersistentVolume is still attached when a node reboots…

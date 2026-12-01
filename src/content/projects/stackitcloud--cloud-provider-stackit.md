---
repo: "stackitcloud/cloud-provider-stackit"
name: "cloud-provider-stackit"
description: "The Official out-of-tree Kubernetes Cloud Controller Manager for STACKIT"
readmeQualityOk: true
url: "https://github.com/stackitcloud/cloud-provider-stackit"
homepage: "https://stackit.cloud"
language: "Go"
languages: ["Go"]
languagePcts: [91]
topics: ["cloud", "kubernetes", "cloud-controller-manager", "stackit", "stackit-cloud", "csi-plugin", "load-balancer"]
stars: 36
forks: 5
openIssues: 2
closedIssues: 6
watchers: 1
contributors: 39
recentReleases: 0
createdAt: "2025-10-16T12:33:46Z"
lastCommitAt: "2026-12-01T21:41:12Z"
lastReleaseAt: "2025-11-20T09:52:57Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 58
maintainers: ["ske-renovate-operator[bot]", "dergeberl", "breuerfelix"]
openGraphImageUrl: "https://opengraph.githubassets.com/60343509e5e0740491bab2a95403da1fa0ce3ee0dcf1ad5ec038bc984241824e/stackitcloud/cloud-provider-stackit"
discussionCount: 0
---

# Cloud Provider STACKIT

This repository contains varous components for running Kubernetes on STACKIT.
This provider allows your Kubernetes cluster to integrate directly with STACKIT APIs.

## Features

This repository hosts the following components:

- Cloud Controller Manager (CCM)
- STACKIT CSI driver
- Kubernetes Resources for the Manager
- Ginko bootstrapped Test Suite

Does not include:

- `readyz` and `healthz`
- Kubernetes Client with self authorization by `inClusterConfig`

## Version Compatibility

The minor versions of `cloud-provider-stackit` are specifically aligned with the minor versions of `kubernetes/kubernetes`. To ensure compatibility, you must use the cloud provider release that matches your cluster's Kubernetes minor version.

**Currently Supported Kubernetes Versions:**

* `v1.34.x`
* `v1.35.x`
* `v1.36.x`
* `v1.37.x`

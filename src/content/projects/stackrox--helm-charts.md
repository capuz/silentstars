---
repo: "stackrox/helm-charts"
name: "helm-charts"
description: "Helm charts for StackRox Kubernetes Security Platform"
readmeQualityOk: true
url: "https://github.com/stackrox/helm-charts"
language: "Go Template"
languages: ["Go Template"]
languagePcts: [98]
stars: 68
forks: 23
openIssues: 0
closedIssues: 0
watchers: 11
contributors: 12
recentReleases: 0
createdAt: "2020-03-30T23:02:23Z"
lastCommitAt: "2026-12-15T09:51:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 75
undervaluedScore: 40
maintainers: ["rhacs-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/e4b8cd76c06958f1121616227003b8e52e14a58c0efdf704d09e88000a526fbf/stackrox/helm-charts"
---

# Helm charts for the StackRox Kubernetes Security Platform

This repository contains Helm charts for the [StackRox Kubernetes Security
Platform](https://www.stackrox.io/) as well as [Red Hat Advanced Cluster Security](https://www.redhat.com/en/technologies/cloud-computing/openshift/advanced-cluster-security-kubernetes) (ACS). StackRox is the Open Source upstream project of ACS.

This repository is a public mirror of [stackrox/release-artifacts](https://github.com/stackrox/release-artifacts/). 
Modifications can only be done by ACS engineers in the source repository.
If you encounter any problems, open an issue in the [stackrox/stackrox](https://github.com/stackrox/stackrox/issues) repository.

## Adding the Helm repository

To use the StackRox charts, add https://raw.githubusercontent.com/stackrox/helm-charts/main/opensource/ as a repository:
```bash
$ helm repo add stackrox https://raw.githubusercontent.com/stackrox/helm-charts/main/opensource/
```

Afterwards, you can update, download, and install the available charts. For example:

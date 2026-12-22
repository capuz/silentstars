---
repo: "edgelesssys/contrast"
name: "contrast"
description: "Deploy and manage confidential containers on Kubernetes"
readmeQualityOk: true
url: "https://github.com/edgelesssys/contrast"
homepage: "https://docs.edgeless.systems/contrast"
language: "Nix"
languages: ["Nix", "Go"]
languagePcts: [48, 47]
stars: 334
forks: 23
openIssues: 5
closedIssues: 16
watchers: 3
contributors: 26
recentReleases: 0
createdAt: "2023-10-12T08:24:05Z"
lastCommitAt: "2026-12-22T12:57:48Z"
lastReleaseAt: "2024-05-21T09:20:32Z"
status: "thriving"
tags: []
healthScore: 94
undervaluedScore: 38
maintainers: ["charludo", "sespiros", "burgerdev"]
openGraphImageUrl: "https://opengraph.githubassets.com/d6a0237b20d7e258e7c7de0fadeecd44e73f9feae15e5dfdc8c4cb689c831880/edgelesssys/contrast"
discussionCount: 4
---

# Contrast

Contrast runs confidential container deployments on Kubernetes at scale.

Contrast is based on the [Kata Containers](https://github.com/kata-containers/kata-containers) and provides an implementation of the confidential containers concept.
Confidential containers are Kubernetes pods that are executed inside a confidential micro-VM and provide strong hardware-based isolation from the surrounding environment.
This works with unmodified containers in a lift-and-shift approach.

## Goal

Contrast is designed to keep all data always encrypted and to prevent access from the infrastructure layer. It removes the infrastructure provider from the trusted computing base (TCB). This includes access from datacenter employees, privileged cloud admins, own cluster administrators, and attackers coming through the infrastructure, for example, malicious co-tenants escalating their privileges.

Contrast integrates fluently with the existing Kubernetes workflows. It's compatible with managed Kubernetes, can be installed as a day-2 operation and imposes only minimal changes to your deployment flow.

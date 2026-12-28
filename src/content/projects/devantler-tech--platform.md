---
repo: "devantler-tech/platform"
name: "platform"
description: "Self-hosted production Kubernetes platform on Talos and Hetzner, run with Flux and KSail. A reference configuration from about €103 a month."
readmeQualityOk: true
url: "https://github.com/devantler-tech/platform"
homepage: "https://github.com/devantler-tech/platform-template"
language: "Go"
languages: ["Go", "Shell"]
languagePcts: [70, 29]
topics: ["cilium", "cloudnative-pg", "flux", "gateway-api", "gitops", "hetzner", "homelab", "infrastructure-as-code", "ksail", "kubernetes"]
stars: 35
forks: 4
openIssues: 385
closedIssues: 1858
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2022-05-20T20:32:47Z"
lastCommitAt: "2026-12-28T16:09:53Z"
lastReleaseAt: "2026-05-26T10:39:45Z"
status: "thriving"
tags: []
healthScore: 96
undervaluedScore: 59
maintainers: ["devantler", "renovate[bot]", "botantler-1[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/72be762d1cfd78f8be1c15985d2aa367037d05509b0295de4026a8d48c634db2/devantler-tech/platform"
---

# Devantler Tech Platform ☸️⛴️

A self-hosted Kubernetes platform for Devantler Tech's business services and
personal applications. This repository contains the configuration for that live
platform, shared as a reference—not a ready-to-use distribution.

The goal is affordable production infrastructure: redundant cluster nodes,
replicated storage, backups, monitoring, and reviewed deployments without a
managed Kubernetes control-plane fee. You still own its operation and recovery.

Want to build a similar platform for yourself? Start with
[platform-template](https://github.com/devantler-tech/platform-template), the
reusable template for creating your own instance.

Changes are reviewed in Git. [Flux](https://fluxcd.io) applies the published
configuration to the cluster automatically.
[KSail](https://github.com/devantler-tech/ksail) manages the Talos clusters and
the workload lifecycle.

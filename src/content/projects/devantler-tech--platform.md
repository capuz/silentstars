---
repo: "devantler-tech/platform"
name: "platform"
description: "DevantlerTech Platform - including deployment artifacts for running the platform in CI/CD and in Talos Omni."
readmeQualityOk: true
url: "https://github.com/devantler-tech/platform"
homepage: "http://platform.devantler.tech/"
language: "Go"
languages: ["Go", "Shell"]
languagePcts: [69, 31]
topics: ["infrastructure"]
stars: 35
forks: 4
openIssues: 338
closedIssues: 1531
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2022-05-20T20:32:47Z"
lastCommitAt: "2026-12-13T12:36:34Z"
lastReleaseAt: "2026-05-26T10:39:45Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 96
undervaluedScore: 59
maintainers: ["devantler", "renovate[bot]", "botantler-2[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a14977c02d3c715e211386fb87aa816081b99f127e190d6049a027c48d5adce8/devantler-tech/platform"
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

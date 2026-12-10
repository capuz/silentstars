---
repo: "JESUSLUG/TowerCrane"
name: "TowerCrane"
description: "A self-hosted GitOps platform for managing and orchestrating Infrastructure as Code"
readmeQualityOk: true
url: "https://github.com/JESUSLUG/TowerCrane"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [63, 36]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-12T16:28:36Z"
lastCommitAt: "2026-12-10T15:54:08Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 28
maintainers: ["JESUSLUG"]
openGraphImageUrl: "https://opengraph.githubassets.com/e6b4b5a8cc5bae96a4f0a21ba2dbb3be9d4c41b0cbd5f73238f4eeda98b7172d/JESUSLUG/TowerCrane"
---

# TowerCrane

TowerCrane is an early, open-source and self-hosted project that aims to bring a GitOps workflow to infrastructure as code.

The idea is to keep your Terraform, OpenTofu or Terragrunt code as it is, and add a few YAML manifests that describe what TowerCrane should manage, where to apply it, in which order and when a person should say "yes". Those manifests can live next to the code (in `.towercrane/`) or in a configuration repository of their own. After a merge on the default branch, TowerCrane tries to plan only what the merge affects, checks the plan against that policy, and then applies it or waits for an approver.

It is a work in progress and still changing often, so expect rough edges.

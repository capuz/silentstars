---
repo: "gardener/ci-infra"
name: "ci-infra"
description: "Test infrastructure for the Gardener project."
readmeQualityOk: true
url: "https://github.com/gardener/ci-infra"
homepage: "https://prow.gardener.cloud"
language: "Go"
languages: ["Go"]
languagePcts: [92]
stars: 7
forks: 75
openIssues: 1
closedIssues: 38
watchers: 4
contributors: 76
recentReleases: 0
createdAt: "2021-11-25T14:31:40Z"
lastCommitAt: "2026-12-14T09:39:13Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 99
undervaluedScore: 90
maintainers: ["renovate[bot]", "gardener-prow-autobumper[bot]", "oliver-goetz"]
openGraphImageUrl: "https://opengraph.githubassets.com/34c96d9ea047b12b483dac8ef15a5cfbd3c7a5649c4a62b96afa168343986353/gardener/ci-infra"
---

# ci-infra

This repository contains configuration files for the testing and automation needs of the Gardener project.

## CI Job Management

Gardener uses a [`prow`](https://github.com/kubernetes/test-infra/blob/master/prow) instance at [prow.gardener.cloud](https://prow.gardener.cloud) to handle CI and automation for parts of the project.
Everyone can participate in a self-service PR-based workflow, where changes are automatically deployed after they have been reviewed and merged.
All job configs are located in [`config/jobs`](https://github.com/gardener/ci-infra/blob/HEAD/config/jobs).

### TestGrid
The results of prow jobs can be visualized in TestGrid in dashboards at [testgrid.k8s.io/gardener](https://testgrid.k8s.io/gardener). We don't run our own TestGrid installation, but include our dashboards into the TestGrid installation of Kubernetes.

We configured dashboards for each of our repositories where we run tests with prow. You find them at [config/testgrids/config.yaml](https://github.com/gardener/ci-infra/blob/HEAD/config/testgrids/config.yaml).

When the desired dashboard is defined, you can add your prow job to a dashboard annotating them like in the example below.

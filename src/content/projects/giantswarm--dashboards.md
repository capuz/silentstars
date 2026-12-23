---
repo: "giantswarm/dashboards"
name: "dashboards"
description: "All our dashboards for Grafana"
readmeQualityOk: true
url: "https://github.com/giantswarm/dashboards"
language: "Shell"
languages: ["Shell"]
languagePcts: [49]
stars: 27
forks: 1
openIssues: 1
closedIssues: 0
watchers: 9
contributors: 54
recentReleases: 0
createdAt: "2020-07-08T14:13:40Z"
lastCommitAt: "2026-12-23T10:42:18Z"
lastReleaseAt: "2021-09-06T13:38:20Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 78
undervaluedScore: 46
maintainers: ["renovate[bot]", "giantswarm-align-files[bot]", "giantswarm-release[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7b23a9300d34cfc0a19dcd09d171498f96cf6ada773bad210a8247a06f9fdc66/giantswarm/dashboards"
---

# Dashboards

This project currently contains Giant Swarm public dashboards.

The goal of this repository is to have both public and Grafana Cloud dashboards defined in one place.

## Management cluster's dashboards

The dashboards located under `helm/dashboards` are the dashboards hosted on each management cluster's grafana.
The "public" ones are accessible by the customer, and the "private" ones are only accessible by Giant Swarm employees.

### Sub-charts

Dashboards are organized into **capability-based sub-charts**, each containing dashboards owned by the responsible team:

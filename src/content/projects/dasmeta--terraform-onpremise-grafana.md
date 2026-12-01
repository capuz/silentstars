---
repo: "dasmeta/terraform-onpremise-grafana"
name: "terraform-onpremise-grafana"
description: "Test repository created by terraform"
readmeQualityOk: true
url: "https://github.com/dasmeta/terraform-onpremise-grafana"
homepage: "https://www.dasmeta.com"
language: "HCL"
languages: ["HCL"]
languagePcts: [88]
topics: ["grafana", "modules", "monitoring", "onpremise", "shared", "terraform"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 14
recentReleases: 0
createdAt: "2023-06-21T09:34:08Z"
lastCommitAt: "2026-12-01T11:58:16Z"
lastReleaseAt: "2023-07-25T09:07:14Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 79
maintainers: ["aghamyan44", "AdelineEmin", "mrdntgrn"]
openGraphImageUrl: "https://opengraph.githubassets.com/4cb650bcbee2431ba7134fa197f786db3ceb5c4d190b10f0aad15405736462c3/dasmeta/terraform-onpremise-grafana"
---

# terraform-onpremise-grafana
https://registry.terraform.io/modules/dasmeta/grafana/onpremise/latest

This module is created to manage any cloud and OnPremise Grafana stack with Terraform.
At this moment we support managing
- Grafana stack
  - grafana
  - prometheus
  - VictoriaMetrics cluster and selectable Operator-managed VMAgent collector
  - loki(with promtail collector)
  - tempo
- Grafana Dashboard with `dashboard` submodule
- Grafana Alerts with `alerts` submodule
- Grafana Contact Points with `contact-points` submodule
- Grafana Notification Policies with `notifications` submodule

More parts are coming soon.

Starting from version v1.24 All AWS related configuration was removed, making the stack independent from AWS(or any cloud provider). An AWS compatible version will be deployed in a new repository.

## Known issues
Grafana provider sometimes has issues with endpoints behind WAFs: https://github.com/grafana/terraform-provider-grafana/issues/1851

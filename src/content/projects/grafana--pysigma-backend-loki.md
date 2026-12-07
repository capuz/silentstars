---
repo: "grafana/pySigma-backend-loki"
name: "pySigma-backend-loki"
description: "pySigma backend for generating Grafana Loki/LogQL rules"
readmeQualityOk: true
url: "https://github.com/grafana/pySigma-backend-loki"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["loki", "siem", "sigma"]
stars: 59
forks: 5
openIssues: 9
closedIssues: 31
watchers: 8
contributors: 61
recentReleases: 0
createdAt: "2022-10-14T08:04:28Z"
lastCommitAt: "2026-12-07T12:32:02Z"
lastReleaseAt: "2023-06-12T16:03:30Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 92
undervaluedScore: 49
maintainers: ["renovate-sh-app[bot]", "ezebunandu", "kelnage"]
openGraphImageUrl: "https://opengraph.githubassets.com/23b88e677b102e2fb53e86bee64e2cf9a53af66aab66863075e587b475708931/grafana/pySigma-backend-loki"
---

# pySigma Loki Backend

This is the Loki backend for pySigma. It provides the package `sigma.backends.loki` with the `LogQLBackend` class.

It supports the following output formats for Sigma rules:

* `default`: plain Loki LogQL queries
* `ruler`: creates Loki LogQL queries in the ruler (YAML) format for generating alerts
* `grafana_alerting`: creates Grafana Alerting provisioning YAML format for deploying alerts directly to Grafana

It also supports the following query formats for and categories of [Sigma Correlation rules](https://github.com/SigmaHQ/sigma-specification/blob/version_2/Sigma_meta_rules.md):
* `default` format using [LogQL metric queries](https://grafana.com/docs/loki/latest/query/metric_queries/):
  * `event_count`
  * `value_count`
  * `value_sum`
  * `value_avg`
  * `value_median`
  * `value_percentile`
  * `temporal`: converted using [LogQL's `and` set operator](https://grafana.com/docs/loki/latest/query/query_reference/#logical-and-set-operators) to intersect a metric query per referenced rule
    * Only correlation rules whose condition requires all referenced rules to match (i.e.

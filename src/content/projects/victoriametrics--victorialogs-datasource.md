---
repo: "VictoriaMetrics/victorialogs-datasource"
name: "victorialogs-datasource"
description: "Grafana datasource for VictoriaLogs"
readmeQualityOk: true
url: "https://github.com/VictoriaMetrics/victorialogs-datasource"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [84]
stars: 204
forks: 42
openIssues: 21
closedIssues: 251
watchers: 11
contributors: 40
recentReleases: 0
createdAt: "2024-01-11T14:15:55Z"
lastCommitAt: "2026-11-30T14:11:43Z"
lastReleaseAt: "2024-09-02T15:01:33Z"
status: "thriving"
tags: []
healthScore: 96
undervaluedScore: 41
maintainers: ["arturminchukov", "renovate[bot]", "victoriametrics-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/679dabc3ab2e049e743aad4c89f975430b665048828a848a311f5dfe2ffe650d/VictoriaMetrics/victorialogs-datasource"
---

---
build:
  list: never
  publishResources: false
  render: never
sitemap:
  disable: true
---
# VictoriaLogs datasource for Grafana

The VictoriaLogs datasource plugin allows you to query and visualize
[VictoriaLogs](https://docs.victoriametrics.com/victorialogs/) data in [Grafana](https://grafana.com/grafana/plugins/victoriametrics-logs-datasource/).

* [VictoriaLogs compatibility](#victorialogs-compatibility)
* [Installation](#installation)
* [Development](#getting-started-development)
* [How to make new release](#how-to-make-new-release)
* [Notes](#notes)
* [License](#license)

Read more about plugin capabilities and application at [VictoriaLogs plugin page](https://grafana.com/grafana/plugins/victoriametrics-logs-datasource/).

## Quick start

To install plugin, try searching for `victorialogs` in Grafana's plugin list.
For gitops follow [installation](#installation) instructions.

Once installed, start exploring logs from [Grafana's Explore page](https://grafana.com/docs/grafana/latest/explore/get-started-with-explore/):

> To search for all logs simply use `*` as a query. See [LogsQL specification](https://docs.victoriametrics.com/victorialogs/logsql/).

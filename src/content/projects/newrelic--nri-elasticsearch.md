---
repo: "newrelic/nri-elasticsearch"
name: "nri-elasticsearch"
description: "New Relic Infrastructure Elasticsearch Integration"
readmeQualityOk: true
url: "https://github.com/newrelic/nri-elasticsearch"
language: "Go"
languages: ["Go"]
languagePcts: [86]
stars: 11
forks: 21
openIssues: 5
closedIssues: 27
watchers: 20
contributors: 60
recentReleases: 0
createdAt: "2018-07-27T12:11:44Z"
lastCommitAt: "2026-11-19T03:31:30Z"
lastReleaseAt: "2018-12-03T12:42:04Z"
status: "quiet"
tags: ["hidden_gem", "legacy_hero", "community_watch", "fork_magnet"]
healthScore: 83
undervaluedScore: 50
maintainers: ["renovate[bot]", "newrelic-coreint-bot", "mbolla22"]
openGraphImageUrl: "https://opengraph.githubassets.com/611020a3b5b3f223e70e1d7a0cbee918e161098f7a54944402f1c86d1814ad74/newrelic/nri-elasticsearch"
---

# New Relic integration for elasticsearch

The New Relic integration for Elasticsearch captures critical performance metrics and inventory reported by Elasticsearch clusters. Data on the cluster, nodes, shards, and indices is collected.

Inventory data is obtained from the elasticsearch.yml file, and metrics and additional inventory data is obtained from the REST API.

## Installation and usage

For installation and usage instructions, see our [documentation web site](https://docs.newrelic.com/docs/integrations/host-integrations/host-integrations-list/elasticsearch-monitoring-integration).

## Compatibility

For compatibility and requirements, see our [documentation web site](https://docs.newrelic.com/docs/infrastructure/host-integrations/host-integrations-list/elasticsearch/elasticsearch-integration/#req).

## Building

Golang is required to build the integration. We recommend Golang 1.11 or higher.

After cloning this repository, go to the directory of the Elasticsearch integration and build it:

```bash
$ make
```

The command above executes the tests for the Elasticsearch integration and builds an executable file called `nri-elasticsearch` under the `bin` directory.

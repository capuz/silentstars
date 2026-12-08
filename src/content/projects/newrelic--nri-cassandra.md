---
repo: "newrelic/nri-cassandra"
name: "nri-cassandra"
description: "New Relic Infrastructure Cassandra Integration"
readmeQualityOk: true
url: "https://github.com/newrelic/nri-cassandra"
language: "Go"
languages: ["Go"]
languagePcts: [83]
topics: ["newrelic", "infrastructure", "integrations", "monitoring", "metrics", "cassandra", "cassandra-database"]
stars: 6
forks: 22
openIssues: 1
closedIssues: 18
watchers: 19
contributors: 67
recentReleases: 0
createdAt: "2018-07-24T09:44:46Z"
lastCommitAt: "2026-11-30T09:42:14Z"
lastReleaseAt: "2020-04-17T09:23:42Z"
status: "watched"
tags: ["hidden_gem", "legacy_hero", "community_watch", "fork_magnet"]
healthScore: 90
undervaluedScore: 63
maintainers: ["newrelic-coreint-bot", "renovate[bot]", "RamanaReddy8801"]
openGraphImageUrl: "https://opengraph.githubassets.com/035d41259e7bb7ec0edebff1aadd5b92682020c752d3e59f15385b50f9f5cfb3/newrelic/nri-cassandra"
---

# New Relic integration for Cassandra

The New Relic integration for Cassandra captures critical performance metrics and inventory reported by Cassandra server.

## Installation and usage

For installation and usage instructions, see our [documentation web site](https://docs.newrelic.com/docs/integrations/host-integrations/host-integrations-list/cassandra-monitoring-integration).

## Building

Golang is required to build the integration. We recommend Golang 1.11 or higher.

After cloning this repository, go to the directory of the Cassandra integration and build it:

```bash
$ make
```

The command above executes tests for the Cassandra Integration and builds an executable file called `nri-cassandra` in `bin` directory.

To start the integration:

```bash
$ ./bin/nri-cassandra --hostname <JMX hostname> --port <JMX port> --username <username> --password <password> --config_path <path to cassandra config>
```

If JMX is configured to use TLS/SSL, add options related to keystore and truststore:

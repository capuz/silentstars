---
repo: "newrelic/nri-postgresql"
name: "nri-postgresql"
description: "New Relic Infrastructure Postgresql Integration"
readmeQualityOk: true
url: "https://github.com/newrelic/nri-postgresql"
language: "Go"
languages: ["Go"]
languagePcts: [92]
stars: 27
forks: 46
openIssues: 3
closedIssues: 27
watchers: 19
contributors: 74
recentReleases: 0
createdAt: "2018-09-14T14:08:54Z"
lastCommitAt: "2026-11-30T09:38:33Z"
lastReleaseAt: "2019-02-05T15:52:45Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 88
undervaluedScore: 52
maintainers: ["RamanaReddy8801", "newrelic-coreint-bot", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/416ee3421b09028ff0f5c1477432ace54e458f14887e27c18ed10449cba9a1ac/newrelic/nri-postgresql"
---

# New Relic integration for PostgreSQL

The New Relic integration for PostgreSQL captures critical performance metrics and inventory reported by PostgreSQL instances. Data on the level of instance, database, and collection is collected. Additionally, the integration can be configured to collect metrics on PgBouncer.

Inventory data for the configuration of the instance is collected from the `pg_statistics` database.

## Requirements

A user with the necessary permissions must be present on the database for all metrics to be collected.

## Installation and usage

For installation and usage instructions, see our [documentation web site](https://docs.newrelic.com/docs/integrations/host-integrations/host-integrations-list/postgresql-monitoring-integration).

## Building

Golang is required to build the integration. We recommend Golang 1.11 or higher.

After cloning this repository, go to the directory of the PostgreSQL integration and build it:

```bash
$ make
```

The command above executes the tests for the PostgreSQL integration and builds an executable file called `nri-postgresql` under the `bin` directory.

To start the integration, run `nri-postgresql`:

---
repo: "cloudfoundry/node-exporter-boshrelease"
name: "node-exporter-boshrelease"
description: "Prometheus Node Exporter BOSH Release"
readmeQualityOk: true
url: "https://github.com/cloudfoundry/node-exporter-boshrelease"
language: "Shell"
languages: ["Shell", "Ruby"]
languagePcts: [56, 37]
topics: ["bosh-release", "prometheus", "bosh-addon", "metrics"]
stars: 10
forks: 10
openIssues: 3
closedIssues: 8
watchers: 42
contributors: 15
recentReleases: 0
createdAt: "2017-01-18T10:15:17Z"
lastCommitAt: "2026-12-22T12:48:09Z"
lastReleaseAt: "2019-08-29T17:46:45Z"
status: "watched"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "legacy_hero", "community_watch", "fork_magnet"]
healthScore: 70
undervaluedScore: 37
maintainers: ["cf-prometheus-ci-bot", "benjaminguttmann-avtq"]
openGraphImageUrl: "https://opengraph.githubassets.com/6332fcf426ca8a7c2aca583654a03dd4532c251f8ea7c4782945136ef129447a/cloudfoundry/node-exporter-boshrelease"
---

# Prometheus Node Exporter BOSH Release

This is a [BOSH](http://bosh.io/) release for the [Prometheus Node Exporter](https://github.com/prometheus/node_exporter) for Linux based stemcells.

It is intented to be deployed as a [BOSH Addon](http://bosh.io/docs/runtime-config.html#addons) and alongside the [Prometheus BOSH Release](https://github.com/bosh-prometheus/prometheus-boshrelease).

## Usage

To use this BOSH release, first upload it to your BOSH:

```
export BOSH_ENVIRONMENT=<name>
bosh upload-release https://github.com/cloudfoundry/node-exporter-boshrelease/releases/download/v5.0.0/node-exporter-5.0.0.tgz
```

Then create a runtime configuration file:

```
releases:
  - name: node-exporter
    version: 5.0.0

addons:
  - name: node_exporter
    jobs:
      - name: node_exporter
        release: node-exporter
    include:
      stemcell:
        - os: ubuntu-trusty
        - os: ubuntu-xenial
    properties: {}
```

Now you can update your [BOSH Runtime Config](http://bosh.io/docs/runtime-config.html) with the previously created file:

```
bosh update-runtime-config <your runtime-config.yaml file location>
```

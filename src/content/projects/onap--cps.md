---
repo: "onap/cps"
name: "cps"
description: "Mirror of the cps repo"
readmeQualityOk: true
url: "https://github.com/onap/cps"
language: "Groovy"
languages: ["Groovy", "Java"]
languagePcts: [51, 44]
stars: 5
forks: 5
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 42
recentReleases: 0
createdAt: "2020-10-29T17:48:52Z"
lastCommitAt: "2026-12-23T10:15:05Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 66
undervaluedScore: 84
maintainers: ["leeanjellamacabuhay", "egernug", "toine-at-est"]
openGraphImageUrl: "https://opengraph.githubassets.com/d0b45152e762da669654e2d0b2218470c44775704bbe38a0d777d16936a7ca9a/onap/cps"
postedAt: "2026-12-21T11:14:51.259Z"
---

# Configuration Persistence Service

## General Information
* [CPS Project Wiki](https://lf-onap.atlassian.net/wiki/spaces/DW/pages/16398157/Configuration+Persistence+Service+Project)

## For Developers
* [Developer Wiki](https://lf-onap.atlassian.net/wiki/spaces/DW/pages/16442177/Configuration+Persistence+Service+Developer+s+Landing+Page)
* [Running CPS locally using Kubernetes](https://github.com/onap/cps/blob/HEAD/cps-charts/README.md)

## Compile & Build Project

```bash
mvn clean install
```

Use `-DskipTests` to speed up the build:

```bash
mvn clean install -DskipTests
```

# IntelliJ setup for ProvMnS API Dependencies
* [Resolving provmns-api classes in IntelliJ](https://github.com/onap/cps/blob/HEAD/provmns-api/README.md)

## Local Git Setup for ProvMnS API JAR

The `provmns-api-18.6.0.jar` file is committed to the repository for faster builds, but gets regenerated during `mvn clean install`. To prevent Git from tracking local changes to this file, run this command after cloning:

```bash
git update-index --skip-worktree provmns-api/local-repo/org/onap/cps/provmns-api/18.6.0/provmns-api-18.6.0.jar
```

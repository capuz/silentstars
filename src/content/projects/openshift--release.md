---
repo: "openshift/release"
name: "release"
description: "Release tooling for OpenShift"
readmeQualityOk: true
url: "https://github.com/openshift/release"
homepage: "https://try.openshift.com"
language: "Shell"
languages: ["Shell"]
languagePcts: [91]
stars: 338
forks: 2488
openIssues: 0
closedIssues: 0
watchers: 23
contributors: 2156
recentReleases: 0
createdAt: "2016-11-30T20:25:21Z"
lastCommitAt: "2026-12-29T17:36:38Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 89
undervaluedScore: 43
maintainers: ["redhat-chai-bot", "deepsm007", "petr-muller"]
openGraphImageUrl: "https://opengraph.githubassets.com/080008e3c75c5aadb289a4428938eb94cfc2260765f27d4ce1838f1b5e3112a3/openshift/release"
---

# OpenShift Release Tooling

This repository holds OpenShift cluster manifests, component build manifests and
CI workflow configuration for OpenShift component repositories for both OKD and
OCP.

## CI Workflow Configuration

To setup a CI workflow for a new repository, use `make new-repo`. See the
[Contributing CI Configuration to the openshift/release Repository](https://docs.ci.openshift.org/docs/how-tos/contributing-openshift-release/)
document for detailed information about how to contribute to this repository.

Configuration files for CI workflows live under [`ci-operator/`](https://github.com/openshift/release/blob/HEAD/ci-operator/)
and are split into the following categories:

---
repo: "metal3-io/project-infra"
name: "project-infra"
description: "Metal3 testing infrastructure configuration"
readmeQualityOk: true
url: "https://github.com/metal3-io/project-infra"
homepage: "https://prow.apps.test.metal3.io"
language: "Shell"
languages: ["Shell", "Groovy"]
languagePcts: [58, 24]
topics: ["jenkins", "prow"]
stars: 26
forks: 30
openIssues: 23
closedIssues: 91
watchers: 5
contributors: 78
recentReleases: 0
createdAt: "2019-09-27T17:01:02Z"
lastCommitAt: "2026-12-15T09:55:21Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 95
undervaluedScore: 72
maintainers: ["metal3-io-bot", "renovate[bot]", "tgerczei"]
openGraphImageUrl: "https://opengraph.githubassets.com/598950c1f8b1ed694922f14a6f1556d1894e1ddc42f1efe97dc2c78a9de96bd9/metal3-io/project-infra"
---

# metal3.io Project Infrastructure

We operate a CI Cluster which runs [Prow](https://github.com/metal3-io/project-infra/blob/HEAD/prow/README.md) to provide CI and
some GitHub automation.

We also run a [Jenkins](https://github.com/metal3-io/project-infra/blob/HEAD/jenkins/README.md) server for some additional CI jobs.

## CI architecture overview

Our CI is split across two systems, each suited to a different kind of job:

- **Prow** coordinates all jobs and directly executes the lightweight ones
  (lint, unit tests, builds, manifest checks) as pods inside its own
  Kubernetes cluster.
- **Jenkins** ([jenkins.nordix.org](https://jenkins.nordix.org)) executes the
  heavier jobs that Prow triggers but doesn't run itself — e2e, integration,
  conformance, and upgrade test suites. Jenkins provisions either a cloud VM
  or, for bare-metal-lab jobs, dispatches to persistent physical hardware.

Prow also runs **Tide**, which automatically merges PRs once they pass
required checks and carry the necessary labels (`lgtm`, `approved`).

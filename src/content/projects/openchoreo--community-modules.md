---
repo: "openchoreo/community-modules"
name: "community-modules"
description: "Community modules for OpenChoreo"
readmeQualityOk: true
url: "https://github.com/openchoreo/community-modules"
language: "Go"
languages: ["Go"]
languagePcts: [90]
stars: 15
forks: 45
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 30
recentReleases: 0
createdAt: "2026-02-13T06:12:07Z"
lastCommitAt: "2026-12-08T18:01:28Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 99
undervaluedScore: 73
maintainers: ["dependabot[bot]", "akila-i", "rashadism"]
openGraphImageUrl: "https://opengraph.githubassets.com/e0459c550f0809d41e32df8a4e4c663389af538b68d37630ceef6e40f3ebc8b3/openchoreo/community-modules"
---

# OpenRiti Community Modules

Community modules are pluggable integrations that extend [OpenRiti](https://openriti.dev/) (formerly OpenChoreo) platform capabilities. They allow operators to customize and enhance areas such as API gateways, CI workflows, observability, and GitOps, without being locked into a single tool stack.

## Prerequisites

- An installed and running [OpenChoreo](https://openriti.dev/) instance.

## Getting Started

Browse the available modules in the [OpenChoreo Ecosystem](https://openriti.dev/ecosystem/) and follow the installation instructions for each module.

For a deeper understanding of how modules work and how to add a new OpenChoreo module, see the [modules overview](https://openriti.dev/docs/platform-engineer-guide/modules/overview/) documentation.

Some modules bundle upstream Helm charts, listed under a **Dependencies** section in their README. Override any of their values with `--set <chart-name>.<value>=...` or by nesting them under `<chart-name>:` in your values file.

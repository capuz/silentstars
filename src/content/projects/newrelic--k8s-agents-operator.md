---
repo: "newrelic/k8s-agents-operator"
name: "k8s-agents-operator"
description: "This project auto-instruments containerized workloads in Kubernetes with New Relic agents."
readmeQualityOk: true
url: "https://github.com/newrelic/k8s-agents-operator"
language: "Go"
languages: ["Go"]
languagePcts: [94]
stars: 13
forks: 24
openIssues: 3
closedIssues: 27
watchers: 12
contributors: 46
recentReleases: 0
createdAt: "2024-04-23T13:29:34Z"
lastCommitAt: "2026-12-28T12:11:53Z"
lastReleaseAt: "2024-06-17T12:07:13Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 95
undervaluedScore: 73
maintainers: ["renovate[bot]", "NewRelic-K8s-Agents-Bot", "dbudziwojskiNR"]
openGraphImageUrl: "https://opengraph.githubassets.com/0d1a90e829b5ec0988c0cdd2456ccc6cea18876a106849b1fc2fa4a5f63cb112/newrelic/k8s-agents-operator"
---

# K8s Agents Operator [](https://codecov.io/gh/newrelic/k8s-agents-operator)

This project auto-instruments containerized workloads in Kubernetes with New Relic agents.

## Table Of Contents

- [Installation](#installation)
- [Instrumentation](https://github.com/newrelic/k8s-agents-operator/blob/HEAD/instrumentation.md)
- [Development](#development)
- [Compatibility](#compatibility)
- [Support](#support)
- [Contribute](#contribute)
- [License](#license)

## Installation

For instructions on how to install the Helm chart, read the [chart's README](https://github.com/newrelic/k8s-agents-operator/blob/HEAD/charts/k8s-agents-operator/README.md)

## Development

We use Minikube and Tilt to spawn a local environment that it will reload after any changes inside the charts or the integration code.

Make sure you have these tools or install them:

* [Install minikube](https://minikube.sigs.k8s.io/docs/start/)
* [Install Tilt](https://docs.tilt.dev/install.html)
* [Install Helm](https://helm.sh/docs/intro/install/)

Start the local environment:

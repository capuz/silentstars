---
repo: "newrelic/nri-discovery-kubernetes"
name: "nri-discovery-kubernetes"
description: "New Relic Kubernetes Auto-Discovery"
readmeQualityOk: true
url: "https://github.com/newrelic/nri-discovery-kubernetes"
language: "Go"
languages: ["Go"]
languagePcts: [88]
stars: 8
forks: 10
openIssues: 1
closedIssues: 20
watchers: 7
contributors: 49
recentReleases: 0
createdAt: "2019-12-04T11:23:52Z"
lastCommitAt: "2026-11-08T07:12:45Z"
lastReleaseAt: "2022-08-02T14:16:24Z"
status: "quiet"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 78
undervaluedScore: 62
maintainers: ["renovate[bot]", "newrelic-coreint-bot", "shashank-reddy-nr"]
openGraphImageUrl: "https://opengraph.githubassets.com/28b2d612c390e3b3aa390b25fe5200ab6a03db7d7b457a1d99dbd1030bcdcc5e/newrelic/nri-discovery-kubernetes"
---

# New Relic Kubernetes Auto-Discovery

Automatically discovers containers (pods) or services running inside Kubernetes and returns a list with their metadata in all namespaces by default. It can be configured to discover on specific namespaces only.

**Discovery Modes:**

- **Pod Discovery** (default): Discovers containers running inside Kubernetes pods
- **Service Discovery**: Discovers Kubernetes services (controlled via `--discover-services` flag)
  - Supports all service types: ClusterIP, NodePort, LoadBalancer, Headless
  - Extracts full service metadata: ports, labels, annotations, selectors

This application is meant to be run alongside the Infrastructure agent to automatically configure integrations based on the discovered containers or services.

## Building

This integration requires a Kubernetes cluster available to deploy and run. For development, we recommend using [Docker](https://docs.docker.com/install/), [Minikube](https://minikube.sigs.k8s.io/docs/start/), and [skaffold](https://skaffold.dev/docs/getting-started/#installing-skaffold).

Currently, tests are totally isolated and you don't need a cluster to run them.

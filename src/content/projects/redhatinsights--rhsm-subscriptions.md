---
repo: "RedHatInsights/rhsm-subscriptions"
name: "rhsm-subscriptions"
description: "Subscriptions-related services for the Insights Platform"
readmeQualityOk: true
url: "https://github.com/RedHatInsights/rhsm-subscriptions"
language: "Java"
languages: ["Java"]
languagePcts: [96]
stars: 76
forks: 57
openIssues: 0
closedIssues: 0
watchers: 11
contributors: 62
recentReleases: 1
createdAt: "2019-03-20T19:26:56Z"
lastCommitAt: "2026-12-15T09:51:12Z"
lastReleaseAt: "2026-09-22T11:12:05Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 90
undervaluedScore: 52
maintainers: ["Sgitario", "red-hat-konflux[bot]", "mstead"]
openGraphImageUrl: "https://opengraph.githubassets.com/0a9483b0582be59a8e94d8412ad3780a00f8bf48e41de60ca5b6e563bd16630c/RedHatInsights/rhsm-subscriptions"
---

# Subscription watch

Subscription watch tracks usage and capacity at an account-level.
Account-level reporting means that subscriptions are not directly associated to machines,
containers, or service instances.

Subscription watch can be thought of as several services that provide related functionality:

Service that syncs system data from Hosted Candlepin into HBI.

Services that sync system/instance telemetry data into Subscription watch.

Service that tallies system usage based on telemetry data from various sources.

Service that syncs subscription/offering data from RH IT services.

Customer facing views of the usage and capacity data.

Services that notify billing services of hourly usage.

Networking diagrams show how requests are routed:

## Deployment

There are currently 3 different ways to deploy the components, with running them locally as the
preferred development workflow.

### Prerequisites

First, ensure you have podman-compose, podman and java 17 installed:

```
sudo dnf install -y podman-compose podman java-17-openjdk-devel
```

Ensure the checkout has the HBI submodule initialized:

```
git submodule update --init --recursive
```

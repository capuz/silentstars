---
repo: "DataDog/datadog-operator"
name: "datadog-operator"
description: "Kubernetes Operator for Datadog Resources"
readmeQualityOk: true
url: "https://github.com/DataDog/datadog-operator"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["kubernetes", "operator", "datadog", "customresourcedefinition", "datadog-agent"]
stars: 388
forks: 162
openIssues: 48
closedIssues: 255
watchers: 174
contributors: 440
recentReleases: 0
createdAt: "2019-11-19T15:41:02Z"
lastCommitAt: "2026-12-29T09:46:40Z"
lastReleaseAt: "2020-10-28T14:04:23Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 96
undervaluedScore: 36
maintainers: ["tbavelier", "gabedos", "nlchung"]
openGraphImageUrl: "https://opengraph.githubassets.com/7c4acb8ac64a157c7c1dfdac1b87f4e5022a5409fab0a73364d3cec280fe79e7/DataDog/datadog-operator"
---

# Datadog Operator

## Overview

> **Note**
>
> `DatadogAgentInternal` was introduced in v1.16.0, enabled by default in v1.22.0, and will become required (opt-out removed) in v1.27.0. See [documentation][20] for details.

> **Warning**
>
> ⚠️ If you are upgrading to **Operator v1.22.0+** from **<v1.18.0** or you haven't migrated Daemonset `matchLabels`, see the [migration guide][19].

> **Warning**
>
> ExtendedDaemonSet support has been removed. Before upgrading from an EDS-capable Operator release, follow the [ExtendedDaemonSet migration guide][21].

The **Datadog Operator** aims to provide a new way of deploying the [Datadog Agent][1] on Kubernetes. Once deployed, the Datadog Operator provides:

- Agent configuration validation that limits configuration mistakes.
- Orchestration of creating/updating Datadog Agent resources.
- Reporting of Agent configuration status in its Kubernetes CRD resource.
- Many other features to come :).

The **Datadog Operator** is [RedHat certified][10] and available on [operatorhub.io][11].

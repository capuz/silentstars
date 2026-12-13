---
repo: "gjorgji-ts/lightsout"
name: "lightsout"
description: "LightsOut is a Kubernetes operator that automatically downscales workloads during off-hours to reduce cost and resource usage."
readmeQualityOk: true
url: "https://github.com/gjorgji-ts/lightsout"
homepage: "https://techsupport.mk/lightsout"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["cost-saving", "k8s-operator", "finops", "workload-optimization", "kubernetes"]
stars: 8
forks: 1
openIssues: 6
closedIssues: 12
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-02-01T14:25:50Z"
lastCommitAt: "2026-12-13T19:20:52Z"
lastReleaseAt: "2026-02-22T11:29:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 66
maintainers: ["gjorgji-ts", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/fbb37d3f12b21d37da30bdf6b6580e861ca55a0cc4c8be26a60514b0f990498b/gjorgji-ts/lightsout"
---

# LightsOut

**Turn the lights off on your dev clusters at night. Turn them back on before anyone notices.**

LightsOut is a Kubernetes operator that scales workloads down outside business hours and restores them in the morning. You write a cron schedule as a custom resource. LightsOut handles Deployments, StatefulSets, CronJobs, and the databases behind them. Your applications need no changes.

## Why LightsOut

A weekday schedule of 06:00 to 18:00 leaves the cluster idle for about two thirds of the week. Nights and weekends are the largest line on a dev or staging invoice, and nobody is using them.

Cutting that bill takes three steps:

1. **LightsOut scales workloads to zero.** Deployments and StatefulSets go to zero replicas, CronJobs suspend, and operator-managed datastores hibernate.
2. **Your node autoscaler removes the empty nodes.** [Karpenter](https://karpenter.sh/) or Cluster Autoscaler sees nodes that nothing requests, and deprovisions them.
3. **The cloud provider stops charging.** No nodes means no compute bill.

In the morning LightsOut restores the original replica counts, and the autoscaler brings the nodes back.

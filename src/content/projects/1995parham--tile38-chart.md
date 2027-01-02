---
repo: "1995parham/tile38-chart"
name: "tile38-chart"
description: "Helm chart for tile38"
readmeQualityOk: true
url: "https://github.com/1995parham/tile38-chart"
language: "Go Template"
languages: ["Go Template"]
languagePcts: [100]
topics: ["tile38", "helm", "k8s"]
stars: 15
forks: 3
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 2
recentReleases: 1
createdAt: "2021-07-25T08:40:16Z"
lastCommitAt: "2027-01-02T10:40:12Z"
lastReleaseAt: "2026-12-10T01:51:13Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 86
undervaluedScore: 46
maintainers: ["1995parham", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/fb57416a7327055da0f7b5ac7878f273f0503ed7fc7e05ee4e8318deda91cec8/1995parham/tile38-chart"
---

# tile38-chart

[Tile38](https://tile38.com) is a fast database for places. It knows where things are, and it can tell you when something enters or leaves an area. This Helm chart runs it on Kubernetes, with copies that share the reads.

- 🧭 **One leader, as many followers as you need.** The leader takes the writes, and each follower is a live copy for reads.
- 💾 **Your data stays.** Every pod has its own volume, and the volumes survive `helm uninstall`.
- 🔒 **Careful by default.** No root user, no extra rights, and no Kubernetes token in the pods.
- 📈 **Ready for Prometheus**, with a ServiceMonitor that you switch on.
- ✅ **Tests included.** `helm test` checks writes, a search by place, and the copies.

## Quick start

You need Helm 3.8 or newer and a cluster that can make volumes.

**1. Install it.**

```bash
helm repo add tile38 https://1995parham.github.io/tile38-chart
helm install tile38 tile38/tile38
```

**2. Put two things on the map**, in Barcelona:

```bash
kubectl exec deploy/tile38-leader -- tile38-cli SET fleet van POINT 41.3874 2.1686
kubectl exec deploy/tile38-leader -- tile38-cli SET fleet bike POINT 41.4036 2.1744
```

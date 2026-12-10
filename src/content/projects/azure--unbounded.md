---
repo: "Azure/unbounded"
name: "unbounded"
description: "Kubernetes Without Boundaries"
readmeQualityOk: true
url: "https://github.com/Azure/unbounded"
homepage: "https://unbounded-cloud.io"
language: "Go"
languages: ["Go", "Rust"]
languagePcts: [56, 35]
stars: 53
forks: 20
openIssues: 83
closedIssues: 105
watchers: 0
contributors: 3025
recentReleases: 0
createdAt: "2026-04-09T15:39:08Z"
lastCommitAt: "2026-12-10T18:35:13Z"
lastReleaseAt: "2026-04-28T19:52:34Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 43
maintainers: ["plombardi89", "jveski", "imiller31"]
openGraphImageUrl: "https://opengraph.githubassets.com/dc8249f137d7807efd1b597d23ccd7fd39120b18214232efe50d9051164e8655/Azure/unbounded"
discussionCount: 0
---

---

> **Early Development** — This project is under active development. It is suitable
> for experimentation and prototyping, but expect rough edges and breaking changes.
> Please report issues on the [Issue Tracker](https://github.com/Azure/unbounded/issues).

## What is Unbounded Kubernetes?

Kubernetes assumes all worker nodes share a network — a single VPC in the cloud
or a flat LAN on-premises. That model breaks when you need compute in multiple
locations: a second cloud region, GPU capacity from a specialized provider,
on-prem hardware behind a NAT, or edge devices at remote sites.

**Unbounded Kubernetes** extends any conformant Kubernetes control plane so that
worker nodes can run anywhere and join back to the cluster over encrypted
tunnels. It provides multiple provisioning paths and a unified networking layer
so that pods, services, and DNS work transparently across sites.

For a deeper dive, see the [Project Overview](https://unbounded-cloud.io/concepts/overview/).

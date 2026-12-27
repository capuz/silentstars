---
repo: "Androz2091/k8s-infrastructure"
name: "k8s-infrastructure"
description: "🕸️ 🚀 My personal server infrastructure - kubernetes cluster - ArgoCD, Longhorn, Kubeseal, Caddy, Prometheus, Loki, Promtail"
readmeQualityOk: true
url: "https://github.com/Androz2091/k8s-infrastructure"
homepage: "https://androz2091.fr"
language: "Shell"
languages: ["Shell", "Mustache"]
languagePcts: [56, 36]
stars: 12
forks: 0
openIssues: 8
closedIssues: 29
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2024-07-17T09:26:37Z"
lastCommitAt: "2026-12-27T12:45:39Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 94
undervaluedScore: 70
maintainers: ["Androz2091"]
openGraphImageUrl: "https://opengraph.githubassets.com/6e63e330c09e92ac52103a69cc62d6232377163eceabe3059a62839fbc5e1cc6/Androz2091/k8s-infrastructure"
---

# k8s infrastructure

## Introduction

This repository contains the infrastructure configuration for my Kubernetes cluster, including all the manifests and documentation.

### Hardware

```mermaid
flowchart LR
    Internet(["Internet"])

    subgraph BHS["Beauharnois, Canada"]
        DED["<b>Worker Node</b><br/>apps and their data<br/><small>8 threads<br/>64 GB RAM<br/>2×8 TB HDD</small><br/>"]
        VPS["<b>VPS</b><br/>control plane<br/><small>2 vCPU<br/>4 GB RAM<br/>40 GB NVMe</small><br/>"]
    end

    subgraph TOR["Toronto, Canada"]
        S3[("<b>OVH Object Storage</b><br/>backups<br/>")]
    end

    Internet -->|HTTPS| DED
    DED <-->|WireGuard tunnel| VPS
    DED -->|nightly| S3
```

This cluster hosts personal services as well as the tools of my freelance business. All applications run on the main worker node, while the control plane runs on a separate VPS. This allows the worker node to be replaced without rebuilding the cluster, while the control plane’s NVMe storage keeps etcd fast. The cost of this setup at OVH is roughly $60/month.

### Access

The firewall lets in only SSH and web traffic, then Caddy decides who reaches which site.

---
repo: "jfroy/flatops"
name: "flatops"
description: "My homelab Kubernetes cluster"
readmeQualityOk: true
url: "https://github.com/jfroy/flatops"
language: "YAML"
languages: ["YAML", "JSON"]
languagePcts: [60, 38]
topics: ["k8s-at-home", "kubesearch", "flux", "gitops", "kubernetes", "renovate", "talos"]
stars: 45
forks: 1
openIssues: 71
closedIssues: 134
watchers: 1
contributors: 15
recentReleases: 0
createdAt: "2024-02-29T03:28:06Z"
lastCommitAt: "2026-12-07T10:33:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 51
maintainers: ["daddy-ro[bot]", "jfroy", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/f5fdd1a51b461bd9723052d954abd75f393168d5de11e93b16ec6e6255cdf110/jfroy/flatops"
---

# ⛵ flatops

A GitOps-managed Kubernetes homelab cluster running on [Talos Linux](https://www.talos.dev/).

## 📋 Overview

This repository contains the declarative configuration for **kantai**, a bare-metal Kubernetes cluster. The cluster is designed for home infrastructure workloads with a focus on:

- **GitOps-driven operations** via FluxCD
- **Advanced networking** with Cilium, Envoy Gateway, external-dns, Cloudflare, and cert-manager
- **Distributed storage** using Rook-Ceph
- **GPU workloads** with NVIDIA GPU Operator
- **Comprehensive observability** using VictoriaMetrics and Grafana
- **Continuous integration** via Renovate

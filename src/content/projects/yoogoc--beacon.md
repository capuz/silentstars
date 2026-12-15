---
repo: "yoogoc/beacon"
name: "beacon"
description: "A native Kubernetes desktop client built with Rust and GPUI. Multi-cluster workspaces, live resource views, Pod logs and terminals, and Argo Workflows visualization."
readmeQualityOk: true
url: "https://github.com/yoogoc/beacon"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["argo-workflows", "cloud-native", "desktop-app", "devops", "gpui", "k8s", "kubernetes", "kubernetes-client", "multi-cluster", "rust"]
stars: 13
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-23T12:36:03Z"
lastCommitAt: "2026-12-15T10:04:39Z"
lastReleaseAt: "2026-09-30T05:47:46Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 89
undervaluedScore: 49
maintainers: ["yoogoc"]
openGraphImageUrl: "https://opengraph.githubassets.com/ec2c5501150f0908e446ef84a01880b71ea73319c8482ae3769c31b2ff1ea0c1/yoogoc/beacon"
---

Multiple clusters · Live resource views · Pod terminals · Custom themes

Built with Rust and GPUI, Beacon brings clusters, resource lists, details, and container tools into one desktop workspace.
It uses your existing kubeconfig and cluster permissions, discovering both built-in resources and CRDs from the cluster without additional plugins.

## Features

| Feature | What you can do |
| --- | --- |
| **Cluster workspace** | Switch contexts from the sidebar and keep multiple clusters connected. Recognize EKS names, set aliases and custom icons, disconnect, and reconnect. |
| **Cluster overview** | Inspect health, CPU / memory / Pod capacity, requests and declared limits, node summaries, and recent warning events. Use session samples with Kubernetes Metrics API or 30m / 1h / 6h history with Prometheus; open node and event details in a side overlay. |
| **Resources and CRDs** | Follow live Watch updates, use kubectl-style columns for built-in resources, and read CRD `additionalPrinterColumns` dynamically. |

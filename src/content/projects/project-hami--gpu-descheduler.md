---
repo: "Project-HAMi/gpu-descheduler"
name: "gpu-descheduler"
description: "GPU defragmentation descheduler for HAMi-virtualized Kubernetes clusters. Consolidates scattered vGPU workloads across nodes via Mutating Admission Webhook and Placement CRDs."
readmeQualityOk: true
url: "https://github.com/Project-HAMi/gpu-descheduler"
homepage: "https://project-hami.io"
language: "Go"
languages: ["Go"]
languagePcts: [93]
topics: ["admission-webhook", "cloud-native", "defragmentation", "descheduler", "gpu", "gpu-scheduling", "gpu-sharing", "hami", "kubernetes", "vgpu"]
stars: 10
forks: 7
openIssues: 6
closedIssues: 10
watchers: 0
contributors: 27
recentReleases: 1
createdAt: "2026-08-21T02:06:40Z"
lastCommitAt: "2026-12-22T10:37:50Z"
lastReleaseAt: "2026-11-26T21:57:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 91
undervaluedScore: 61
maintainers: ["moezdil", "dependabot[bot]", "hectorandac"]
openGraphImageUrl: "https://opengraph.githubassets.com/e374321d78f9844770a9b621aa795acc2e37712d5bd0a42e04abeb17a5bccce9/Project-HAMi/gpu-descheduler"
---

# HAMi GPU Descheduler

English | [中文](https://github.com/Project-HAMi/gpu-descheduler/blob/HEAD/README_CN.md)

The descheduler moves GPU Pods on [HAMi](https://github.com/Project-HAMi/HAMi) clusters. You tell it where a Pod should go with a `HamiPodPlacement`. It can evict the old Pod, and it pins the next matching Pod to the GPUs you chose.

## Requirements

| Component | Version |
|-----------|---------|
| HAMi | v2.10.0 or later. Tested with v2.10.0 and v2.11.0. |
| Kubernetes | v1.24 or later. v0.0.3 is tested with v1.33, earlier releases with v1.24 and v1.36. |
| Helm | v3.8 or later |

## Install

Install a release:

```bash
helm install gpu-descheduler oci://docker.io/projecthami/gpu-descheduler-webhook \
  --version 0.0.3-chart --namespace kube-system
```

The chart lives next to the image on Docker Hub, tagged `<version>-chart`. Since v0.0.3, images are signed with cosign and ship an SBOM, and each GitHub release carries the chart package and its cosign bundle. To verify them:

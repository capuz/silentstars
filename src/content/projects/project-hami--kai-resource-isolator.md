---
repo: "Project-HAMi/KAI-resource-isolator"
name: "KAI-resource-isolator"
description: "GPU memory isolation for KAI-Scheduler GPU-sharing workloads, powered by HAMi-core."
readmeQualityOk: true
url: "https://github.com/Project-HAMi/KAI-resource-isolator"
language: "Go"
languages: ["Go"]
languagePcts: [79]
topics: ["cloud-native", "gpu", "gpu-sharing", "kubernetes"]
stars: 8
forks: 9
openIssues: 3
closedIssues: 14
watchers: 0
contributors: 27
recentReleases: 0
createdAt: "2026-04-08T06:53:36Z"
lastCommitAt: "2026-12-15T17:00:46Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 86
undervaluedScore: 73
maintainers: ["moezdil", "blackdragoon26", "hami-robot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/07635a7d6278fe4a495827ed3401419f8bfcb393a99574412573851b69636b56/Project-HAMi/KAI-resource-isolator"
---

# kai-resource-isolator

> GPU memory isolation for [KAI-Scheduler](https://github.com/NVIDIA/KAI-Scheduler) GPU-sharing workloads, powered by [HAMi-core](https://github.com/Project-HAMi/HAMi-core).

`kai-resource-isolator` enforces a **hard GPU memory limit per container**. KAI-Scheduler lets a Pod request a share of a GPU through `gpu-fraction` or `gpu-memory` annotations (e.g. `gpu-memory: "4096"` for 4096 MiB), but without memory isolation a container can still allocate the full GPU memory at the CUDA level. This project closes that gap: it injects [HAMi-core](https://github.com/Project-HAMi/HAMi-core)'s `libvgpu.so` into GPU-sharing Pods so that CUDA memory allocation calls are intercepted and capped at the amount the Pod was allocated.

## How it works

Two components collaborate to make GPU sharing safe:

| Component | Role |
| --- | --- |
| **DaemonSet** (`libsync`) | Copies `libvgpu.so` (HAMi-core) to `/usr/local/vgpu` on every node, or on the nodes `librarySync.nodeSelector` selects |
| **Mutating webhook** | Injects the `/usr/local/vgpu` hostPath volume and patches `/etc/ld.so.preload` into Pods that request GPU-sharing resources |

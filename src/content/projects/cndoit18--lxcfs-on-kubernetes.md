---
repo: "cndoit18/lxcfs-on-kubernetes"
name: "lxcfs-on-kubernetes"
description: "This project will automatically deploy LXCFS while mounted to the container"
readmeQualityOk: true
url: "https://github.com/cndoit18/lxcfs-on-kubernetes"
homepage: "https://cndoit18.github.io/lxcfs-on-kubernetes/"
language: "Go"
languages: ["Go"]
languagePcts: [71]
topics: ["lxcfs", "kubernetes", "container"]
stars: 56
forks: 23
openIssues: 0
closedIssues: 15
watchers: 2
contributors: 8
recentReleases: 0
createdAt: "2021-09-10T06:39:31Z"
lastCommitAt: "2026-12-25T10:54:23Z"
lastReleaseAt: "2025-07-01T10:14:02Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 82
undervaluedScore: 37
maintainers: ["yxxhero", "dependabot[bot]", "cndoit18"]
openGraphImageUrl: "https://opengraph.githubassets.com/b2b4e626d0874f43a5a888277478769cc4e1614bae781a8d89524772bcad3dad/cndoit18/lxcfs-on-kubernetes"
---

# lxcfs-on-kubernetes

This project will automatically deploy [LXCFS](https://github.com/lxc/lxcfs) while mounted to the container

## Introduction

[LXCFS](https://github.com/lxc/lxcfs) is a small FUSE filesystem written with the intention of making Linux
containers feel more like a virtual machine. It started as a side-project of
`LXC` but is useable by any runtime.

[LXCFS](https://github.com/lxc/lxcfs) will take care that the information provided by crucial files in `procfs`
such as:

```
/proc/cpuinfo
/proc/diskstats
/proc/meminfo
/proc/stat
/proc/swaps

/proc/uptime
/proc/slabinfo
/sys/devices/system/cpu
/sys/devices/system/cpu/online
```

are container aware such that the values displayed (e.g. in `/proc/uptime`)
really reflect how long the container is running and not how long the host is
running.

## Prerequisites

1. `Kubernetes` cluster (v1.19+) is running. For local development purpose, check [Kind installation](https://kind.sigs.k8s.io/docs/user/quick-start/#installation).

you can enable the namespace for injection.

```
kubectl label namespace default mount-lxcfs=enabled
```

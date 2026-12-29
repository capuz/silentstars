---
repo: "alialjaffer/homelab"
name: "homelab"
description: "Kubernetes YAML manifests for my self-hosted cluster (Talos) and the apps and deployments running on it, synced with ArgoCD"
readmeQualityOk: true
url: "https://github.com/alialjaffer/homelab"
homepage: "https://alialjaffer.com/case-study/homelab/"
language: "Python"
languages: ["Python"]
languagePcts: [39]
topics: ["homelab", "kubernetes", "pihole", "talos-linux"]
stars: 8
forks: 3
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2025-11-17T07:26:39Z"
lastCommitAt: "2026-12-29T13:40:20Z"
status: "thriving"
tags: []
healthScore: 74
undervaluedScore: 70
maintainers: ["alialjaffer", "update-manifests-homelab[bot]", "openbotgit[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ce8f961b4269b86062900aa6713d083bedbdcaf72ce8affffa9468eb97dcfd43/alialjaffer/homelab"
---

My Kubernetes homelab, running on Talos Linux and managed entirely through ArgoCD. Everything is in this repo - if it's not here, it doesn't exist on the cluster.

**Talos:** v1.13.8 (control plane) / v1.13.7 (workers)
**Kubernetes:** v1.36.2

*The picture uses made-up data.*

---

## Nodes

### Control plane

MacBook Pro Mid-2012 (13"). Yes, really.

It runs `cp0` at `192.168.8.99` with a custom-built Talos kernel because Apple's EFI firmware rejects the LLD-compiled kernel that ships in v1.13.0+. Intel Core i5 (Ivy Bridge), 16GB DDR3, 256GB SATA SSD. The whole kernel build story is in [docs/talos-intel-mac.md](https://github.com/alialjaffer/homelab/blob/HEAD/docs/talos-intel-mac.md).

`wrk0` and `wrk1` also run the control-plane role, so the cluster has three stacked etcd members.

### Workers

Four Lenovo M920q Tiny nodes. Fanless-ish, low power, surprisingly capable.

| Node | IP            | Status |
| ---- | ------------- | ------ |
| wrk0 | 192.168.8.101 | Ready  |
| wrk1 | 192.168.8.102 | Ready  |
| wrk2 | 192.168.8.103 | Ready  |
| wrk3 | 192.168.8.100 | Ready  |

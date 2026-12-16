---
repo: "jlengelbrecht/prox-ops"
name: "prox-ops"
description: "Proxmox-native Talos K8s—Flux GitOps, Terraform, Ceph, and multi-VLAN wizardry 🧙‍♂️"
readmeQualityOk: true
url: "https://github.com/jlengelbrecht/prox-ops"
language: "Python"
languages: ["Python", "YAML"]
languagePcts: [49, 40]
stars: 6
forks: 1
openIssues: 3
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-09-14T05:17:44Z"
lastCommitAt: "2026-12-16T16:19:56Z"
status: "thriving"
tags: []
healthScore: 84
undervaluedScore: 69
maintainers: ["jlengelbrecht", "renovate[bot]", "homelab0-agents[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/cfc06478ec80dade638b4e45eaed7c3ec955d2e7fb04b67e5c5a0f79cef89397/jlengelbrecht/prox-ops"
---

---

_Production-grade Kubernetes homelab — Proxmox VE • Talos Linux • Flux GitOps • Cilium • Rook-Ceph • GPU-accelerated AI._

---

## 📖 Overview

Prox-Ops is the complete infrastructure-as-code definition for a 15-node Kubernetes cluster running on a four-host Proxmox VE cluster. It runs media services, home automation, observability tooling, and a self-hosted AI/RAG stack on consumer GPUs — all reconciled from this repository by Flux.

The design goals are:

- **Reproducibility** — every node, network, and workload is declared in Git. The cluster can be rebuilt from a clean Proxmox install.
- **Immutable nodes, upgraded in place** — Talos nodes are immutable and API-driven. [tuppr](https://github.com/home-operations/tuppr) upgrades Talos and Kubernetes one node at a time from versions committed here; Image Factory schematics are the single source of truth for kernel args and drivers.
- **GitOps end-to-end** — Flux v2 reconciles every workload from `main`. Direct cluster mutation is reserved for emergency rollback.
- **Encrypted by default** — secrets live in Git as SOPS+age ciphertext, fed into the cluster via External Secrets Operator + 1Password Connect.

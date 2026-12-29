---
repo: "ProfMoo/home"
name: "home"
description: "My homelab baremetal-to-k8s media and \"do anything\" server. Codified and GitOpsified"
readmeQualityOk: true
url: "https://github.com/ProfMoo/home"
language: "YAML"
languages: ["YAML"]
languagePcts: [86]
topics: ["music", "containers", "kubernetes", "media", "proxmox", "k8s-at-home", "kubesearch"]
stars: 25
forks: 3
openIssues: 1
closedIssues: 8
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2021-08-09T23:02:18Z"
lastCommitAt: "2026-12-29T17:07:03Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 98
undervaluedScore: 61
maintainers: ["ProfMoo", "robottoms-up[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/75e5ebe02877de1ccdb1fff1ab2ceb8536b396cae96c24a27ed607ad99ff61f1/ProfMoo/home"
---

# [Moo's Pasture](https://github.com/ProfMoo/home)

A [onedr0p home-ops](https://github.com/onedr0p/home-ops) inspired project, with some [ProfMoo](https://github.com/ProfMoo) sprinkled in.

---

## Overview

A mono-repository for my homelab Kubernetes cluster. I strictly adhere to Infrastructure as Code (IaC) and GitOps practices using OSS tools like Kubernetes, OpenTofu, Talos, Flux, Renovate, and GitHub Actions.

### Infrastructure

I use [Talos](https://github.com/siderolabs/talos), [OpenTofu](https://opentofu.org/), and [Proxmox](https://github.com/proxmox) to spin up Kubernetes in a GitOps fashion in [this directory](https://github.com/ProfMoo/home/blob/HEAD/infrastructure).

Proxmox, a VM-management and hypervisor technology, is used to spin up VMs on the compute bare-metal rack servers. These raw VMs are bootstrapped via OpenTofu with Talos configuration(s) that create a functional Kubernetes cluster with the initial cluster components (such as Flux) already deployed.

---
repo: "ArthurVardevanyan/HomeLab"
name: "HomeLab"
description: "HomeLab Server & Desktop Configuration"
readmeQualityOk: true
url: "https://github.com/ArthurVardevanyan/HomeLab"
homepage: "https://www.arthurvardevanyan.com/homelab.html"
language: "YAML"
languages: ["YAML"]
languagePcts: [97]
topics: ["kubernetes", "okd", "homelab", "terraform"]
stars: 23
forks: 13
openIssues: 30
closedIssues: 13
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2021-11-05T00:41:06Z"
lastCommitAt: "2026-12-29T15:47:56Z"
lastReleaseAt: "2025-04-17T15:14:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 86
undervaluedScore: 63
maintainers: ["ArthurVardevanyan", "homelab-okd[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/424783612/acb84fdd-24b7-4b50-a6cc-8c7ba0f59e4e"
---

# HomeLab Infrastructure

For a detailed history of the project's evolution, see [CHANGELOG.md](https://github.com/ArthurVardevanyan/HomeLab/blob/HEAD/CHANGELOG.md).

- [HomeLab Infrastructure](#homelab-infrastructure)
  - [Overview](#overview)
  - [Architecture Overview](#architecture-overview)
  - [Repository Structure](#repository-structure)
  - [Components](#components)
    - [1. Infrastructure \& Provisioning (`/ansible`, `/machineConfigs`)](#1-infrastructure--provisioning-ansible-machineconfigs)
  - [Hardware Inventory](#hardware-inventory)
    - [Kubernetes](#kubernetes)
      - [Machines](#machines)
        - [Storage](#storage)
      - [Kubernetes Nodes](#kubernetes-nodes)
        - [Ceph Performance Tests](#ceph-performance-tests)
        - [GPU](#gpu)
  - [Network Architecture](#network-architecture)
    - [Physical Topology](#physical-topology)
    - [Networking Machines](#networking-machines)
    - [VLAN Map](#vlan-map)
    - [2. Kubernetes Cluster (`/okd`)](#2-kubernetes-cluster-okd)
    - [3. GitOps \& Applications (`/kubernetes`)](#3-gitops--applications-kubernetes)
    - [4. Tooling (`/containers`, `main.bash`)](#4-tooling-containers-mainbash)
    -…

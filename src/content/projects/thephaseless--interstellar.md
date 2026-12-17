---
repo: "ThePhaseless/Interstellar"
name: "Interstellar"
description: "Homelab stack"
readmeQualityOk: true
url: "https://github.com/ThePhaseless/Interstellar"
homepage: "https://nerine.dev"
language: "HCL"
languages: ["HCL", "Shell"]
languagePcts: [48, 36]
topics: ["zsh", "docker", "docker-compose"]
stars: 9
forks: 0
openIssues: 3
closedIssues: 3
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2024-01-01T20:57:00Z"
lastCommitAt: "2026-12-17T22:55:34Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 69
maintainers: ["ThePhaseless"]
openGraphImageUrl: "https://opengraph.githubassets.com/885d620688b23c7d4a9e481b12fe9f5e6680c511c88082c3a54f6726e994b783/ThePhaseless/Interstellar"
---

# Interstellar Homelab

A GitOps-managed Kubernetes homelab running TalosOS on Proxmox. Apps are published directly on the home connection through Traefik and gated by Authentik; Tailscale carries DNS and cluster administration.

## 🌐 Architecture Overview

```mermaid
flowchart TB
    subgraph Internet["🌐 Public Internet"]
        Users(["Users"])
    end

    subgraph Private["🏠 Home LAN"]
        Devices(["Private Devices"])
    end

    subgraph Tailscale["🔐 Tailscale Mesh"]
        TS(("AdGuard DNS<br/>cluster admin"))
    end

    subgraph Proxmox["🖥️ Proxmox Host"]
        subgraph Cluster["TalosOS Cluster"]
            Edge["Traefik + Authentik<br/>192.168.1.11"]
            T1["talos-1<br/>GPU"]
            T2["talos-2"]
            T3["talos-3"]
        end
        Storage[("ZFS<br/>NFS + LongHorn")]
    end

    Users -->|"*.nerine.dev :443"| Edge
    Devices -->|LAN| Edge
    Devices -.->|DNS| TS
    TS -.->|kubectl| Cluster
    Edge --> T1 & T2 & T3
    T1 & T2 & T3 <--> Storage

    style Internet fill:#e1f5fe
    style Private fill:#f3e5f5
    style Tailscale fill:#e8f5e9
    style Proxmox fill:#fce4ec
    style Cluster fill:#fff8e1
```

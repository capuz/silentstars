---
repo: "shrinedogg/biggs.dog"
name: "biggs.dog"
description: "A good boy."
readmeQualityOk: true
url: "https://github.com/shrinedogg/biggs.dog"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["flux", "gitops", "kubernetes", "kubesearch", "renovate", "selfhosted"]
stars: 14
forks: 2
openIssues: 15
closedIssues: 45
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2025-12-24T19:28:05Z"
lastCommitAt: "2026-12-05T19:36:47Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 62
maintainers: ["shrinedogg", "renovate[bot]", "fluxcdbot"]
openGraphImageUrl: "https://opengraph.githubassets.com/d3171e55dc312bd3aad17a57133ead2bb77377c8a6eaab6d9d6c0da133f5a510/shrinedogg/biggs.dog"
---

# biggs.dog

> Biggs was my dog. He was the best boy and when I found out I could buy a domain with .dog as the extension, I migrated my homelab services to biggs.dog to honor him.

## Overview

This is a mono repository for home infrastructure and Kubernetes clusters, following Infrastructure as Code (IaC) and GitOps practices using [Flux](https://fluxcd.io/). Desired state lives in Git; Flux reconciles it into the clusters.

The homelab is split across **two clusters**:

- **`cluster0`** - an on-prem single-node [Talos Linux](https://www.talos.dev/) management cluster (LAN IP `192.168.2.31`) acting as the **management plane**: the Talos management plane ([Omni](https://omni.siderolabs.io/)), Talos Image Factory, root identity ([Dex](https://dexidp.io/)), [OpenEBS](https://openebs.io/) storage, the Cluster API (CAPI) management subtree, cert-manager, external-secrets, and Cilium CNI. Remote access uses the UniFi Dream Machine (UDM) built-in VPN.

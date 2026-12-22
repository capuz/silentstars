---
repo: "silogen/cluster-forge"
name: "cluster-forge"
description: "Kubernetes operator which sets up all platform tools to have a cluster ready for applications to run."
readmeQualityOk: true
url: "https://github.com/silogen/cluster-forge"
language: "Go Template"
languages: ["Go Template", "Shell"]
languagePcts: [46, 26]
topics: ["kubernetes", "kubernetes-cluster", "kubernetes-tools"]
stars: 25
forks: 9
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 33
recentReleases: 0
createdAt: "2024-10-21T06:09:01Z"
lastCommitAt: "2026-12-22T12:55:49Z"
lastReleaseAt: "2025-12-18T11:18:21Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 88
undervaluedScore: 59
maintainers: ["Q-Dub", "rodrodsilo", "pre"]
openGraphImageUrl: "https://opengraph.githubassets.com/e3690c0f543b2c60388b65964d3b620c6df630cf0d4e616b4af257b4750b0e97/silogen/cluster-forge"
---

# Cluster-Forge
> **Important**
>
> #### *Instructions for installing the AMD Enterprise AI reference stack (for most users) are [here](https://enterprise-ai.docs.amd.com/en/latest/platform-infrastructure/on-premises-installation.html)*

### A Kubernetes platform automation tool that deploys [AMD Enterprise AI reference stack](https://enterprise-ai.docs.amd.com/en/latest/) with complete GitOps infrastructure.

## Table of Contents

- [Overview](#overview)
- [Quick Start](#-quick-start)
- [Architecture](#-architecture)
- [Components](#-components)
- [Configuration](#-configuration)
- [Documentation](#-documentation)
- [License](#-license)

## Overview

**Cluster-Forge** bundles third-party, community, and in-house components into a single, GitOps-managed stack deployable in Kubernetes clusters. It automates the deployment of a complete AI/ML compute platform with all essential services pre-configured and integrated.

Using a bootstrap-first deployment model, Cluster-Forge establishes GitOps infrastructure (ArgoCD, Gitea, OpenBao) before deploying the complete application stack via ArgoCD's app-of-apps pattern.

**Ideal for:**

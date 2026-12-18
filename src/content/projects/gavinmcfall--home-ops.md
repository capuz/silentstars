---
repo: "gavinmcfall/home-ops"
name: "home-ops"
description: "HomeOps driven by Kubernetes and GitOps using Flux"
readmeQualityOk: true
url: "https://github.com/gavinmcfall/home-ops"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["ansible", "flux", "gitops", "k3s", "k8s-at-home", "kubernetes", "kubesearch", "renovate", "self-hosted"]
stars: 37
forks: 3
openIssues: 1
closedIssues: 16
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2024-01-04T23:52:22Z"
lastCommitAt: "2026-12-18T14:07:02Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 57
maintainers: ["nerdz-bot[bot]", "gavinmcfall"]
openGraphImageUrl: "https://opengraph.githubassets.com/b828e05db5a85d950486aaf4906ef3bbe30959291d8c3eb0daab425727a01b95/gavinmcfall/home-ops"
---

### My Home Operations Repository :octocat:

_... managed with Flux, Renovate, and GitHub Actions_ 🤖

---

## 📖 Overview

This is a mono repository for my home infrastructure and Kubernetes cluster. I try to adhere to Infrastructure as Code (IaC) and GitOps practices using tools like [Kubernetes](https://kubernetes.io/), [Flux](https://github.com/fluxcd/flux2), [Renovate](https://github.com/renovatebot/renovate), and [GitHub Actions](https://github.com/features/actions).

---

## ⛵ Kubernetes

My Kubernetes cluster is deployed with [Talos](https://www.talos.dev). This is a semi-hyper-converged cluster, workloads and block storage share the same available resources on my nodes while I have a separate server with ZFS for NFS/SMB shares, bulk file storage and backups.

If you want to try and follow along with how I built my cluster please check out the amazing template here:

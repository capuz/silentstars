---
repo: "entigolabs/entigo-infralib"
name: "entigo-infralib"
description: "Production-tested Terraform modules and Helm charts for running a complete Kubernetes platform on AWS or Google Cloud."
readmeQualityOk: true
url: "https://github.com/entigolabs/entigo-infralib"
homepage: "https://www.entigo.com/infralib"
language: "HCL"
languages: ["HCL", "Go"]
languagePcts: [57, 25]
topics: ["argocd", "aws", "devops", "gcp", "gitops", "infrastucture-as-code", "internal-developer-platform", "kubernetes", "opentofu", "platform-engineering"]
stars: 15
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 17
recentReleases: 0
createdAt: "2023-06-09T12:00:06Z"
lastCommitAt: "2026-12-22T11:49:40Z"
lastReleaseAt: "2023-07-20T00:41:00Z"
status: "thriving"
tags: []
healthScore: 99
undervaluedScore: 73
maintainers: ["romanvilu", "github-actions[bot]", "martivo"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/651512110/6417639a-8a3a-427f-8e1c-90606566fa3d"
discussionCount: 0
---

---

> **Looking to provision a platform? You want the [agent](https://github.com/entigolabs/entigo-infralib-agent).** It's the tool you install and run. This Infralib repo is where modules are developed and tested — useful if you're contributing a module or want to see how one works.

> **In production since 2023.** Released and tested every weekday against live AWS, Google Cloud and Azure accounts. Used by Estonia's Information System Authority (RIA) and the Health and Welfare Information Systems Centre (TEHIK).

New here? Follow the [quickstart guide](https://infralib-quickstart.dev.entigo.dev/).

## What this is

This repository holds the building blocks — the opinionated Terraform / OpenTofu modules and Kubernetes Helm charts we repeatedly use to run real platforms: networking, EKS/GKE/AKS clusters, autoscaling, ArgoCD, ingress, observability, DNS and TLS, secrets, and more. The modules work with either Terraform or OpenTofu.

You can consume them in three ways:

---
repo: "dntosas/capi2argo-cluster-operator"
name: "capi2argo-cluster-operator"
description: "Capi2Argo Cluster Operator (CACO) can be deployed on a CAPI Management cluster and dynamically convert Workload cluster credentials into Argo Cluster definitions."
readmeQualityOk: true
url: "https://github.com/dntosas/capi2argo-cluster-operator"
language: "Go"
languages: ["Go"]
languagePcts: [91]
topics: ["cluster-api", "capi", "kubernetes", "operator", "argocd", "argo", "clusterapi"]
stars: 104
forks: 23
openIssues: 7
closedIssues: 6
watchers: 5
contributors: 9
recentReleases: 0
createdAt: "2022-02-16T17:59:52Z"
lastCommitAt: "2026-12-05T12:25:09Z"
lastReleaseAt: "2022-02-21T06:39:37Z"
status: "thriving"
tags: []
healthScore: 89
undervaluedScore: 26
maintainers: ["dntosas", "jonathanrainer", "argo1984"]
openGraphImageUrl: "https://opengraph.githubassets.com/eea36a952b7945cda109c6fc803618f2c121131f4c5d0fa2b47df6193cdd72ab/dntosas/capi2argo-cluster-operator"
---

# Capi2Argo Cluster Operator

**Capi-2-Argo Cluster Operator (CACO)** converts [ClusterAPI](https://cluster-api.sigs.k8s.io/) cluster credentials into [ArgoCD](https://argo-cd.readthedocs.io/en/stable/) cluster definitions and keeps them synchronized. It bridges the automation gap for teams that use ClusterAPI to provision Kubernetes clusters and ArgoCD to manage workloads on them.

## The Problem

[ClusterAPI](https://cluster-api.sigs.k8s.io/) provides declarative APIs for provisioning, upgrading, and operating multiple Kubernetes clusters. [ArgoCD](https://argo-cd.readthedocs.io/en/stable/) is a GitOps continuous delivery tool that deploys applications to target Kubernetes clusters.

A typical pipeline looks like this:

1. Git holds Kubernetes cluster definitions as CRDs
2. ArgoCD watches these resources from Git
3. ArgoCD deploys definitions on a Management Cluster
4. ClusterAPI reconciles the definitions
5. ClusterAPI provisions clusters on the cloud provider
6. ClusterAPI stores provisioned cluster credentials as Kubernetes Secrets
7. :x: **ArgoCD has no way to discover and authenticate to the new clusters**

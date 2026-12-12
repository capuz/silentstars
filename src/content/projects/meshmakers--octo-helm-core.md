---
repo: "meshmakers/octo-helm-core"
name: "octo-helm-core"
description: "Helm charts for OctoMesh"
readmeQualityOk: true
url: "https://github.com/meshmakers/octo-helm-core"
language: "Shell"
languages: ["Shell", "Go Template"]
languagePcts: [56, 44]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 5
recentReleases: 0
createdAt: "2024-05-28T13:12:55Z"
lastCommitAt: "2026-12-12T18:57:10Z"
lastReleaseAt: "2024-06-13T10:51:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 62
maintainers: ["mmgerald", "reikla", "mesh-mro"]
openGraphImageUrl: "https://opengraph.githubassets.com/9db1e17ba6da0d2088564ca5604959463792d633a1571661ce7be928accc995d/meshmakers/octo-helm-core"
---

# OctoMesh Helm Charts

This repository contains the helm charts for OctoMesh. The charts are hosted on GitHub pages and can be accessed using the following URL:

```bash
https://meshmakers.github.io/charts
```
# About OctoMesh

OctoMesh is at the forefront of data infrastructure innovation, enabling organizations to build decentralized data architectures that are both scalable and resilient. With OctoMesh, you can connect disparate data sources with unprecedented ease, ensuring that your data is accessible, secure, and compliant across the board.

# Getting started

There are several helm charts available in this repository:
1) octo-mesh: The core services of OctoMesh. This is typically installed centrally and supports multiple tenants.
2) octo-mesh-crds: This chart contains all custom resource definitions (CRDs) required by OctoMesh Communication Operator
3) octo-mesh-communication-operator: This chart contains the OctoMesh Communication Operator, which is responsible for managing adapters on edge clusters.
4) octo-mesh-demo-app: This chart contains the OctoMesh demo app.

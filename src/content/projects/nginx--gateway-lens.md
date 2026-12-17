---
repo: "nginx/gateway-lens"
name: "gateway-lens"
description: "Gateway Lens is a tool that watches Kubernetes Gateway API resources and presents them as an interactive topology graph in a browser dashboard."
readmeQualityOk: true
url: "https://github.com/nginx/gateway-lens"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [55, 39]
topics: ["dashboard", "gateway-api", "kubernetes"]
stars: 7
forks: 2
openIssues: 5
closedIssues: 17
watchers: 1
contributors: 16
recentReleases: 5
createdAt: "2026-08-24T20:00:53Z"
lastCommitAt: "2026-12-17T23:00:12Z"
lastReleaseAt: "2026-12-17T22:59:47Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 61
maintainers: ["renovate[bot]", "sjberman", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/98e06757ab3fd053c0a04967f88fd9e213ac800dff4eb0f25568cfe5e3009894/nginx/gateway-lens"
discussionCount: 0
---

# Gateway Lens

Gateway Lens is a diagnostic tool that watches Kubernetes
[Gateway API](https://gateway-api.sigs.k8s.io/) resources in a cluster and
presents them as an interactive topology graph in a browser dashboard.

> Requires **Gateway API v1.6+** CRDs to be installed in the cluster.

## Getting Started

There are two ways to run Gateway Lens: downloading and running the binary
locally against a kubeconfig, or installing it into the cluster as a Pod.

### Option 1: Run Locally

**Prerequisites:**

- A **kubeconfig** pointing at a cluster with Gateway API v1.6+ CRDs installed

Download the latest binary for your platform from the
[Releases page](https://github.com/nginx/gateway-lens/releases/latest),
then run it:

```sh
# Linux/macOS example
tar -xzf gateway-lens_<version>_<os>_<arch>.tar.gz
chmod +x gateway-lens
./gateway-lens

# Open the dashboard
open http://localhost:8080
```

### Option 2: Run in Kubernetes

Gateway Lens can run as a Pod inside the cluster it's watching, either via manifests or a Helm chart.

#### Manifests

Provided in [`deploy/manifests.yaml`](https://github.com/nginx/gateway-lens/blob/HEAD/deploy/manifests.yaml):

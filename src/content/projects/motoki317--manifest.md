---
repo: "motoki317/manifest"
name: "manifest"
description: "k8s manifests ☸ for services under toki317.dev"
readmeQualityOk: true
url: "https://github.com/motoki317/manifest"
language: "Shell"
languages: ["Shell"]
languagePcts: [62]
topics: ["k8s-at-home", "homelab"]
stars: 8
forks: 1
openIssues: 1
closedIssues: 11
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2023-04-07T10:50:06Z"
lastCommitAt: "2026-12-24T20:29:51Z"
status: "thriving"
tags: []
healthScore: 98
undervaluedScore: 76
maintainers: ["motoki317", "moto-renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/351a3a00a068300054cea04d664ebb7b12c2e0c748645ea511a1c0891c49a0d5/motoki317/manifest"
postedAt: "2026-08-04T06:15:28.702Z"
---

# manifest

This repository stores the Kubernetes manifests for the services on `toki317.dev`, such as traQ, Harbor, and NeoShowcase. Each top-level directory is one app. Argo CD deploys each app from `main`, so **a merge to `main` changes the live service.**

You can render an app's manifests (without Secrets) with no cluster access. [Nix](https://nixos.org/download/) with flakes is the only requirement:

```sh
git clone https://github.com/motoki317/manifest && cd manifest
nix develop
just build gitea
```

- [Change, add, or retire an app](https://github.com/motoki317/manifest/blob/HEAD/.github/guides/local.md)
- [Merge Renovate PRs that need manual review](https://github.com/motoki317/manifest/blob/HEAD/.github/guides/renovate.md)

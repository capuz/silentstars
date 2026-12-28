---
repo: "VizzleTF/homelab"
name: "homelab"
description: "Bare-metal Talos cluster run by ArgoCD: Cilium + Gateway API, OpenBao + External Secrets, CloudNativePG, VolSync, VictoriaMetrics. Read-only mirror of a private Forgejo origin."
readmeQualityOk: true
url: "https://github.com/VizzleTF/homelab"
language: "Shell"
languages: ["Shell"]
languagePcts: [68]
topics: ["helm", "kubernetes", "terraform", "argocd", "cilium", "cloudnative-pg", "external-secrets", "gateway-api", "gitops", "homelab"]
stars: 14
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2024-02-26T11:19:19Z"
lastCommitAt: "2026-12-28T12:12:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 60
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/eb81f78d6f5dbe8e0e4f2836b27018a1d1281f1dba53e8350090ce6e7af73d7b/VizzleTF/homelab"
---

# Homelab: Talos + ArgoCD

A single-tenant home cluster: four bare-metal Talos nodes managed by ArgoCD, with OpenBao as the only source of truth for secrets. Terraform provisions it, VictoriaMetrics monitors it, and VolSync backs it up to S3 on a TrueNAS NAS and to OVH.

> This GitHub copy is a sanitized read-only mirror. Origin lives on a private Forgejo instance. After every merge to `main`, a Forgejo Actions workflow rewrites history with `git filter-repo --replace-text`, scans the result with `gitleaks` and force-pushes it to GitHub. SHAs do not match upstream, and some literals (domains, IPs, emails) are replaced.

---

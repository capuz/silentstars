---
repo: "andrew-codes/home-ops"
name: "home-ops"
description: "Homelab, GitOps and automation services mono-repo; provisioned on Proxmox and deployed to K8s."
readmeQualityOk: true
url: "https://github.com/andrew-codes/home-ops"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [38, 37]
topics: ["home-assistant", "nodejs", "github-actions", "docker", "kubernetes", "python", "terraform", "microservices", "typescript", "self-hosted"]
stars: 26
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2020-11-30T16:58:57Z"
lastCommitAt: "2026-12-29T17:30:07Z"
lastReleaseAt: "2026-04-20T20:48:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 90
undervaluedScore: 55
maintainers: ["andrew-codes", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d7d31ef834083b63d7d5e4c4ad9cc5c20a65ed879fc8525e5a86361fd69ee935/andrew-codes/home-ops"
discussionCount: 0
---

# Home Ops

This mono-repo consists of all the applications and services used in my home lab and automation of my home. Some features of this repo include:

- automated provisioning and deployment of services on Proxmox and K8s cluster
- the remodel site and the Control4 license service are the only services exposed to the Internet, through a Cloudflare tunnel; everything else is reachable on the tailnet only (see [Access model](#access-model))
- Grafana is also reachable on the tailnet through the [Tailscale Kubernetes operator](https://github.com/andrew-codes/home-ops/blob/HEAD/infrastructure/base/tailscale-operator/README.md), for CLI and agent use
- service configuration and secrets are managed by a 1Password vault
- centralized logging, metrics, and monitoring

Most `nx` commands in this repository read the 1Password vault `home-ops`. If the terminal loads an `OP_SERVICE_ACCOUNT_TOKEN` that cannot see it, run `unset OP_SERVICE_ACCOUNT_TOKEN` first.

## Access model

Two names go through the Cloudflare tunnel (`infrastructure/production/cloudflared/config.yaml`). The tunnel's catch-all returns 404.

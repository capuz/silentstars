---
repo: "vanillauys/terraform-provider-dokploy"
name: "terraform-provider-dokploy"
description: "Dokploy Terraform Provider"
readmeQualityOk: true
url: "https://github.com/vanillauys/terraform-provider-dokploy"
homepage: "https://registry.terraform.io/providers/vanillauys/dokploy/latest/docs"
language: "Go"
languages: ["Go"]
languagePcts: [92]
topics: ["dokploy", "open-source", "opentofu", "opentofu-provider", "terraform", "terraform-provider"]
stars: 12
forks: 3
openIssues: 0
closedIssues: 17
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-07-23T08:24:21Z"
lastCommitAt: "2026-12-15T10:03:25Z"
lastReleaseAt: "2026-08-22T21:07:52Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 56
maintainers: ["vanillauys", "dependabot[bot]", "sandah"]
openGraphImageUrl: "https://opengraph.githubassets.com/ed5ef7d42c89fb0b8a4bf4966664d29ec43ae951f58534d788260aeb3d5e1cc6/vanillauys/terraform-provider-dokploy"
discussionCount: 0
---

# Terraform provider for Dokploy

Manage a self-hosted [Dokploy](https://dokploy.com) server as code, with
Terraform or OpenTofu. Declare your projects, applications, compose stacks,
databases, domains, backups, and integrations. `terraform apply` creates
them, deploys them, and keeps them in sync.

- **48 resources and 45 data sources.** Each one has an acceptance test that
  runs against a real Dokploy server on every pull request and every night.
- **Deploys on change.** A service redeploys when its configuration changes,
  and the apply waits for the deploy to finish.
- **Secrets stay out of state.** Every secret attribute has a write-only
  companion (`<name>_wo`) for Terraform 1.11 or later.
- **Docker Swarm settings** on applications and databases: replicas,
  placement, update and rollback policy, health checks, and more.
- **Connection checks.** `verify_connection = true` tests a registry,
  destination, git provider, AI endpoint, or notification channel during
  the apply.

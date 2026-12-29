---
repo: "terrakube-io/terraform-provider-terrakube"
name: "terraform-provider-terrakube"
description: "Terraform provider for Terrakube"
readmeQualityOk: true
url: "https://github.com/terrakube-io/terraform-provider-terrakube"
homepage: "https://registry.terraform.io/providers/terrakube-io/terrakube/latest/docs"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["terraform", "terraform-provider", "terrakube"]
stars: 11
forks: 31
openIssues: 20
closedIssues: 76
watchers: 1
contributors: 34
recentReleases: 0
createdAt: "2023-10-02T17:02:25Z"
lastCommitAt: "2026-12-29T17:09:51Z"
lastReleaseAt: "2024-10-04T13:32:52Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 93
undervaluedScore: 86
maintainers: ["user-cube", "jakegroves", "Macbet"]
openGraphImageUrl: "https://opengraph.githubassets.com/ede28c7928a5025ec92bed12e0cfa10706c24a07dd65aec78bffa1d3efede00a/terrakube-io/terraform-provider-terrakube"
---

# Terraform Provider for Terrakube

Manage a [Terrakube](https://docs.terrakube.io/) installation with Terraform or OpenTofu:
organizations, workspaces, variables, teams, VCS and SSH connections, modules, policies, and more.

- [Provider documentation](https://registry.terraform.io/providers/terrakube-io/terrakube/latest/docs)
- [Terrakube documentation](https://docs.terrakube.io/)

## Requirements

- Terraform 1.0 or later, or OpenTofu. Write-only arguments (`*_wo`) need 1.11 or later of either.
  Ephemeral resources need Terraform 1.10 or OpenTofu 1.11 or later.
- A Terrakube API and an access token. See [API tokens](https://docs.terrakube.io/user-guide/organizations/api-tokens).

## Usage

```hcl
terraform {
  required_providers {
    terrakube = {
      source = "terrakube-io/terrakube"
    }
  }
}

provider "terrakube" {
  endpoint = "https://terrakube-api.example.com"
  token    = var.terrakube_token
}

data "terrakube_organization" "org" {
  name = "my-organization"
}

resource "terrakube_project" "project" {
  name            = "platform"
  organization_id = data.terrakube_organization.org.id
  description     = "Groups related workspaces together"
}
```

---
repo: "planetscale/terraform-provider-planetscale"
name: "terraform-provider-planetscale"
description: "Terraform provider for PlanetScale"
readmeQualityOk: true
url: "https://github.com/planetscale/terraform-provider-planetscale"
language: "Go"
languages: ["Go"]
languagePcts: [97]
stars: 34
forks: 6
openIssues: 7
closedIssues: 35
watchers: 1
contributors: 28
recentReleases: 0
createdAt: "2023-07-22T02:58:01Z"
lastCommitAt: "2026-12-10T18:45:44Z"
lastReleaseAt: "2025-01-23T19:28:51Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 58
maintainers: ["nholden", "ayrton", "hiradp"]
openGraphImageUrl: "https://opengraph.githubassets.com/c300a538fad532d006c847e7c3d13d1c5fff91ac9a073c35aeb6d2ad45d4e9b0/planetscale/terraform-provider-planetscale"
---

# PlanetScale Terraform Provider

## Summary

Terraform Provider for PlanetScale: Manage your PlanetScale resources with Terraform

## Table of Contents

* [PlanetScale Terraform Provider](#planetscale-terraform-provider)
  * [Installation](#installation)
  * [Authentication](#authentication)
  * [Conceptual model](#conceptual-model)
  * [Available Resources and Data Sources](#available-resources-and-data-sources)
  * [Testing the provider locally](#testing-the-provider-locally)
* [Contributing](#contributing)

## Installation

To install this provider, copy and paste this code into your Terraform configuration. Then, run `terraform init`.

```hcl
terraform {
  required_providers {
    planetscale = {
      source  = "planetscale/planetscale"
      version = "1.22.0"
    }
  }
}

provider "planetscale" {
  server_url = "..." # Optional - can use PLANETSCALE_SERVER_URL environment variable
}
```

## Authentication

This provider supports authentication configuration via environment variables and provider configuration.

The configuration precedence is:

- Provider configuration
- Environment variables

Available configuration:

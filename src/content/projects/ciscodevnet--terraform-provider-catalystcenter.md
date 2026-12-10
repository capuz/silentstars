---
repo: "CiscoDevNet/terraform-provider-catalystcenter"
name: "terraform-provider-catalystcenter"
description: "Terraform Cisco Catalyst Center Provider"
readmeQualityOk: true
url: "https://github.com/CiscoDevNet/terraform-provider-catalystcenter"
homepage: "https://registry.terraform.io/providers/CiscoDevNet/catalystcenter"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["catalyst", "catalyst-center", "cisco", "dna-center", "dnac", "terraform", "terraform-provider"]
stars: 14
forks: 25
openIssues: 2
closedIssues: 71
watchers: 4
contributors: 15
recentReleases: 0
createdAt: "2023-10-30T14:37:45Z"
lastCommitAt: "2026-12-10T15:51:53Z"
lastReleaseAt: "2024-05-21T11:11:32Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 97
undervaluedScore: 83
maintainers: ["kuba-mazurkiewicz", "Pson123", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/41528e7ed895e944605da9443c345458871f6f7fc89514260725ef01f064d336/CiscoDevNet/terraform-provider-catalystcenter"
---

# Terraform Provider Cisco Catalyst Center

The Catalyst Center provider provides resources to interact with a Cisco Catalyst Center instance. It communicates with Catalyst Center via the REST API.

All resources and data sources have been tested with the following releases.

| Platform        | Version |
| --------------- | ------- |
| Catalyst Center | 2.3.7.10 |
| Catalyst Center | 2.3.7.11 |
| Catalyst Center | 3.1.5 |
| Catalyst Center | 3.2.3 |

Documentation: <https://registry.terraform.io/providers/CiscoDevNet/catalystcenter/latest>

## Requirements

- [Terraform](https://www.terraform.io/downloads.html) >= 1.11
- [Go](https://golang.org/doc/install) >= 1.25

## Building The Provider

1. Clone the repository
2. Enter the repository directory
3. Build the provider using the Go `install` command:

```shell
go install
```

## Adding Dependencies

This provider uses [Go modules](https://github.com/golang/go/wiki/Modules).
Please see the Go documentation for the most up to date information about using Go modules.

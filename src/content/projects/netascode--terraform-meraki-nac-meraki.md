---
repo: "netascode/terraform-meraki-nac-meraki"
name: "terraform-meraki-nac-meraki"
description: "Terraform Cisco Meraki Network-as-Code Module"
readmeQualityOk: true
url: "https://github.com/netascode/terraform-meraki-nac-meraki"
homepage: "https://registry.terraform.io/modules/netascode/nac-meraki/meraki"
language: "HCL"
languages: ["HCL"]
languagePcts: [97]
topics: ["cisco", "iac", "meraki", "netascode", "network-as-code", "terraform", "terraform-module"]
stars: 9
forks: 10
openIssues: 19
closedIssues: 29
watchers: 5
contributors: 12
recentReleases: 0
createdAt: "2024-04-30T07:38:34Z"
lastCommitAt: "2026-12-18T09:58:41Z"
lastReleaseAt: "2026-03-31T16:35:01Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 86
undervaluedScore: 81
maintainers: ["jon-humphries", "vozhyk-", "netascode-gen"]
openGraphImageUrl: "https://opengraph.githubassets.com/c9ab0f84a27e9f4a7f390a35a2c96e7156adf15ca3ac66fca05f2431c1135130/netascode/terraform-meraki-nac-meraki"
---

# Terraform Network-as-Code Cisco Meraki Module

A Terraform module to configure Cisco Meraki.

## Usage

This module supports an inventory driven approach, where a complete Meraki configuration or parts of it are either modeled in one or more YAML files or natively using Terraform variables.

## Examples

Configuring an organization administrator using YAML:

#### `organization.yaml`

```yaml
meraki:
  domains:
    - name: EMEA
      administrator:
        name: Dev Admin
      organizations:
        - name: Dev
          admins:
            - name: Dev Admin
              email: devadmin@foobar.com
              authentication_method: Email
              org_access: full
```

#### `main.tf`

```hcl
module "meraki" {
  source  = "netascode/nac-meraki/meraki"
  version = ">= 0.1.0"

  yaml_files = ["organizations_admins.yaml"]
}
```

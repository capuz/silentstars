---
repo: "CrowdStrike/terraform-azurerm-cloud-registration"
name: "terraform-azurerm-cloud-registration"
description: "Register Azure tenant to Falcon"
readmeQualityOk: true
url: "https://github.com/CrowdStrike/terraform-azurerm-cloud-registration"
homepage: "https://registry.terraform.io/modules/CrowdStrike/cloud-registration/azurerm/latest"
language: "HCL"
languages: ["HCL"]
languagePcts: [100]
stars: 6
forks: 10
openIssues: 1
closedIssues: 1
watchers: 2
contributors: 14
recentReleases: 0
createdAt: "2025-04-01T17:20:24Z"
lastCommitAt: "2026-12-29T14:34:17Z"
lastReleaseAt: "2026-03-31T02:25:09Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 77
undervaluedScore: 62
maintainers: ["talmog-cs", "mzastavnyi-cs", "JessicaKane213"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b76a81404fdbd89d8b800d41acb176fa7d1914c0dacc3bbc126148769c26f10/CrowdStrike/terraform-azurerm-cloud-registration"
---

## Introduction

This Terraform module enables registration and configuration of Azure accounts with CrowdStrike's Falcon Cloud Security. It provides a comprehensive solution for integrating Azure environments with CrowdStrike's cloud security services, including service principal creation, asset inventory configuration, and real-time visibility through log ingestion.

Key features:
- Service Principal creation with Microsoft Graph permissions
- Asset Inventory configuration for both subscription and management group scopes
- Real-time visibility with log ingestion (Activity Logs and Entra ID logs)
- Automatic discovery of active subscriptions within management groups

## Pre-requisites
### Generate API Keys

CrowdStrike API keys are required to use this module. It is highly recommended that you create a dedicated API client with only the required scopes.

1. In the CrowdStrike console, navigate to **Support and resources** > **API Clients & Keys**. Click **Add new API Client**.
2. Add the required scopes for your deployment:

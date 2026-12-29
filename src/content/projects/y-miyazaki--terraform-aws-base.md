---
repo: "y-miyazaki/terraform-aws-base"
name: "terraform-aws-base"
description: "Initially set base configuration created by Terraform."
readmeQualityOk: true
url: "https://github.com/y-miyazaki/terraform-aws-base"
language: "Shell"
languages: ["Shell", "HCL"]
languagePcts: [68, 25]
topics: ["aws", "iac", "terraform", "terraform-module"]
stars: 15
forks: 5
openIssues: 1
closedIssues: 10
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2021-03-23T12:32:57Z"
lastCommitAt: "2026-12-29T10:28:37Z"
lastReleaseAt: "2022-04-03T05:08:51Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 98
undervaluedScore: 71
maintainers: ["y-miyazaki", "renovate[bot]", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/fbc7807c0946f3ffd4b079ea3ac71fdd4d423e7be5bcfa0213b2c6b5492ea5d9/y-miyazaki/terraform-aws-base"
---

# AWS Base Terraform Infrastructure

Production-ready Terraform stacks for AWS account baselines — security, IAM, cost management, logging, and monitoring, all deployable by toggling `terraform.tfvars`.

**[Documentation](https://y-miyazaki.github.io/terraform-aws-base/)** · **[Quick Start](https://y-miyazaki.github.io/terraform-aws-base/tutorials/baseline-quickstart/)** · **[Architecture](https://y-miyazaki.github.io/terraform-aws-base/explanation/architecture/)** · **[Module Catalog](https://y-miyazaki.github.io/terraform-aws-base/reference/module-catalog/)**

---

## Why AWS Base Terraform Infrastructure

Setting up a secure and observable AWS account from scratch requires configuring dozens of services (GuardDuty, Security Hub, Config, CloudTrail, budgets, alarms, etc.) — a process that is repetitive, error-prone, and hard to keep consistent across environments. This project solves that by packaging AWS best-practice configurations into reusable, toggle-driven Terraform stacks so you can achieve compliance and monitoring coverage in minutes, not weeks.

## Overview

Each feature is toggled on/off via `terraform.example.tfvars`. The directory is divided into four stacks:

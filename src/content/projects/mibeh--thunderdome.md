---
repo: "mibeh/thunderdome"
name: "thunderdome"
description: "A purple team oriented cyber range deployed in AWS with Terraform"
readmeQualityOk: true
url: "https://github.com/mibeh/thunderdome"
language: "HCL"
languages: ["HCL", "Shell"]
languagePcts: [79, 21]
topics: ["terraform", "packer", "aws", "cyberrange", "cloud", "devops", "iac", "networking", "purpleteam", "mitre-attack"]
stars: 12
forks: 1
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2020-05-20T18:50:08Z"
lastCommitAt: "2026-12-09T17:10:08Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 81
undervaluedScore: 33
maintainers: ["mibeh"]
openGraphImageUrl: "https://opengraph.githubassets.com/0ae5489979e7a2cd62de186633e714781413a5df08a5f32b81d9e9dd51a0e1d8/mibeh/thunderdome"
---

# Thunderdome Cyber Range

Thunderdome creates a single-Availability-Zone AWS cyber range with private Kali and VECTR hosts. Operators reach VECTR through AWS Client VPN and reach the hosts through AWS Systems Manager. The EC2 instances do not receive public IP addresses; a public NAT gateway provides outbound access for first-boot installation and updates.

The repository uses the current official Kali AWS Marketplace image and Canonical Ubuntu 22.04 for VECTR. It does not build custom AMIs. Automated tests validate the Terraform and bootstrap logic locally, but a successful local test does not prove that a particular AWS account has the required permissions, service quotas, Marketplace entitlement, or network capacity. Review the saved Terraform plan before applying it.

## Prerequisites

You need:

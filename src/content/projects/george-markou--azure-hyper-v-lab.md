---
repo: "george-markou/Azure-Hyper-V-Lab"
name: "Azure-Hyper-V-Lab"
description: "The Azure Hyper-V Lab makes virtualization on Azure effortless, perfect for experimenting, learning, and building proof-of-concepts."
readmeQualityOk: true
url: "https://github.com/george-markou/Azure-Hyper-V-Lab"
homepage: "https://www.markou.me"
language: "PowerShell"
languages: ["PowerShell"]
languagePcts: [66]
topics: ["azure", "bicep", "cloudlab", "hyperv", "windowsserver"]
stars: 15
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2022-03-26T17:28:08Z"
lastCommitAt: "2026-12-26T23:43:22Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 65
undervaluedScore: 39
maintainers: ["george-markou"]
openGraphImageUrl: "https://opengraph.githubassets.com/65be2a79ffd87a88932172b73a68488a3fde822e249e0098d753878a9a225c18/george-markou/Azure-Hyper-V-Lab"
---

# Azure Hyper-V Lab

Build a Windows Server 2025 Hyper-V learning lab in Azure.

**Deploy the host > Bootstrap > Active Directory > optional IIS/SQL or Azure Arc.**

## What is deployed

- A Windows Server 2025 VM with nested virtualization, Trusted Launch, and Premium SSDs, including a 512 GiB data disk.
- Hyper-V, DHCP, NAT networking, and Windows/Azure management tools.
- A desktop launcher. Bootstrap downloads the guest ISO and prepares its base disk when you start it.
- By default, a managed identity with resource-group permissions for Azure Arc.

## Architecture

Base host only; optional identity, role assignments, and Arc resources are not shown.

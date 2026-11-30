---
repo: "siderolabs/omni-infra-provider-proxmox"
name: "omni-infra-provider-proxmox"
description: "Proxmox infrastructure provider for Omni"
readmeQualityOk: true
url: "https://github.com/siderolabs/omni-infra-provider-proxmox"
language: "Go"
languages: ["Go"]
languagePcts: [83]
stars: 103
forks: 34
openIssues: 12
closedIssues: 32
watchers: 2
contributors: 30
recentReleases: 2
createdAt: "2025-10-01T18:26:24Z"
lastCommitAt: "2026-11-30T11:58:25Z"
lastReleaseAt: "2026-11-28T13:15:36Z"
status: "thriving"
tags: []
healthScore: 83
undervaluedScore: 39
maintainers: ["utkuozdemir", "netshad0w", "adrianipopescu"]
openGraphImageUrl: "https://opengraph.githubassets.com/63db84d68df47049bdd62ab2a63a9924d1292c405b19adfeafdaea0328523c73/siderolabs/omni-infra-provider-proxmox"
discussionCount: 3
---

# Omni Infrastructure Provider for Proxmox

Can be used to automatically provision Talos nodes in a Proxmox cluster.

## Requirements

- Proxmox VE cluster
- User account with sufficient permissions to manage VMs and resources (example uses root)
- Omni account and infrastructure provider key
- Network connectivity between the infrastructure provider and your Proxmox cluster

## Running Infrastructure Provider

Create the configuration file for the provider:

```yaml
proxmox:
  username: root
  password: 123456
  url: "https://homelab.proxmox:8006/api2/json"
  insecureSkipVerify: true
  realm: "pam"
```

> **Note:**
>
> - Replace the `url` value with the address of your own Proxmox server.
> - You can use a different user instead of `root` if you grant it the necessary permissions to manage resources in your Proxmox cluster.
> - Instead of `username` and `password`, you can authenticate with an API token by setting `tokenID` (e.g. `omni@pve!provider`) and `tokenSecret`.

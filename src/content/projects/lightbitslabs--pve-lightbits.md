---
repo: "LightBitsLabs/pve-lightbits"
name: "pve-lightbits"
description: "Proxmox VE storage plugin for Lightbits Block Storage Server — provision and connect VM disks as NVMe-oF TCP volumes"
readmeQualityOk: true
url: "https://github.com/LightBitsLabs/pve-lightbits"
language: "Perl"
languages: ["Perl", "Shell"]
languagePcts: [72, 28]
topics: ["lightbits", "nvme-of", "nvme-tcp", "proxmox", "proxmox-ve", "pve", "storage"]
stars: 19
forks: 0
openIssues: 0
closedIssues: 9
watchers: 0
contributors: 3
recentReleases: 6
createdAt: "2026-06-01T08:44:40Z"
lastCommitAt: "2026-12-27T12:46:48Z"
lastReleaseAt: "2026-10-24T15:10:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 54
maintainers: ["roiyz-lb"]
openGraphImageUrl: "https://opengraph.githubassets.com/2c99cee041ce1a40a05f59985d6cfc2818b585d57dbb13b6055362aca296e4f8/LightBitsLabs/pve-lightbits"
---

# Lightbits Storage Plugin for Proxmox VE

A native Proxmox VE storage plugin that integrates [Lightbits LightOS](https://www.lightbitslabs.com/) as a block storage backend. VM disks are created as Lightbits volumes and connected to Proxmox hosts via **NVMe-oF**, delivering NVMe-class latency and throughput. The currently supported transport is **NVMe-oF TCP** - no specialised hardware required.

> **Open-source, community-driven project.** Maintained by Lightbits Labs and the community on a best-effort basis via GitHub. See [Project Status and Support](#project-status-and-support) for the support model and how this relates to Lightbits LightOS commercial offerings.

---

## What This Plugin Does

Proxmox VE manages VM disks through a pluggable storage layer. This plugin teaches Proxmox how to:

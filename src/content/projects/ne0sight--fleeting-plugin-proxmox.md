---
repo: "nE0sIghT/fleeting-plugin-proxmox"
name: "fleeting-plugin-proxmox"
description: "A GitLab Fleeting plugin for Proxmox VE"
readmeQualityOk: true
url: "https://github.com/nE0sIghT/fleeting-plugin-proxmox"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 1
createdAt: "2026-03-13T22:01:27Z"
lastCommitAt: "2026-12-11T19:27:48Z"
lastReleaseAt: "2026-11-05T19:16:41Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 71
undervaluedScore: 58
maintainers: ["nE0sIghT"]
openGraphImageUrl: "https://opengraph.githubassets.com/e813b409cbd6c530648dfb8b312543b87c502bad887920b4d68a235c90433cdd/nE0sIghT/fleeting-plugin-proxmox"
---

# Fleeting Plugin Proxmox

A GitLab Fleeting plugin for Proxmox VE.

## Overview

This plugin provisions ephemeral Proxmox VMs for GitLab Runner Fleeting and has been exercised with both `instance` and `docker-autoscaler`.

- QEMU only
- Linux guests only
- SSH connector only
- Cloud-Init networking in either `static` or `dhcp` mode
- dedicated Proxmox pool, dedicated VMID range, and mandatory management tags

Tested against Proxmox VE 8 and Proxmox VE 9.

### Template Placement

The plugin supports multi-node runner layouts where each node must clone runner VMs onto its own local storage.

When `template_stage_mode` is enabled, the plugin prepares managed per-node staged templates during `Init()` and clones runner VMs from them.

This works around the Proxmox VE limitation that, even with a template on shared storage, runner VMs still cannot be provisioned directly onto each node's own local storage in a multi-node layout.

## Build and Install

Use the repository `Makefile`:

```bash
make test
make build
```

This produces:

```text
dist/fleeting-plugin-proxmox
```

To cross-compile both Linux architectures, run `make all` (or `make -j2 all` for parallel builds):

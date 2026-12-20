---
repo: "boxd-sh/virtax"
name: "virtax"
description: "Fast microVMs with orchestration, storage and networking under one API."
readmeQualityOk: true
url: "https://github.com/boxd-sh/virtax"
homepage: "https://virtax.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [80]
topics: ["bare-metal", "cloud-infrastructure", "copy-on-write", "hypervisor", "infrastructure", "kvm", "live-migration", "microvm", "orchestration", "rust"]
stars: 337
forks: 15
openIssues: 1
closedIssues: 4
watchers: 1
contributors: 5
recentReleases: 5
createdAt: "2026-11-24T05:48:48Z"
lastCommitAt: "2026-12-20T12:54:32Z"
lastReleaseAt: "2026-12-19T10:22:11Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 96
undervaluedScore: 30
maintainers: ["laurci"]
openGraphImageUrl: "https://opengraph.githubassets.com/058bc3b975cf1c00370c226e442fae232729d4ca27633146c94c9d07c829ca79/boxd-sh/virtax"
---

Virtax is a source-available, fully integrated, and performance focused virtualization platform, built to be built on.<br>
  Fast microVMs, orchestration across nodes, storage and network management, all under a unified, easy to use API.

  Build your product on it. Once it makes you significant money, you buy a license.

## Why

Virtualization workloads are changing. It is no longer about running a few dozen virtual machines with no idea what runs inside them. It is about running the same kind of machine at huge scale: hundreds of thousands of CI jobs, AI sandboxes or game servers. You control what runs inside, and you want to own the compute layer too, usually for a multi-tenant product.

Modern microVM hypervisors such as [Firecracker](https://github.com/firecracker-microvm/firecracker) fit these workloads well. What they lack is the infrastructure around them that traditional virtualization platforms such as [ESXi](https://www.vmware.com/products/cloud-infrastructure/vsphere) provide: orchestration, integrated storage and networking, live migration and backups.

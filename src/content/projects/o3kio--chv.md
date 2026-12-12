---
repo: "o3kio/chv"
name: "chv"
description: "CellHV - Cloud Hypervisor control plane for lightweight virtualization and infrastructure evaluation."
readmeQualityOk: true
url: "https://github.com/o3kio/chv"
homepage: "https://cellhv.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [82]
topics: ["cloud-hypervisor", "control-plane", "infrastructure", "kvm", "open-source", "rust", "virtualization", "technical-preview"]
stars: 10
forks: 2
openIssues: 21
closedIssues: 182
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-04-05T14:34:29Z"
lastCommitAt: "2026-12-12T18:40:34Z"
lastReleaseAt: "2026-11-06T20:09:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 71
maintainers: ["senolcolak"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1202053506/7f0580a9-9c48-4b98-9540-d0599df62a7b"
---

**Control plane for Cloud Hypervisor.** Run KVM-based virtual machines on the
Linux host you control — lifecycle, serial console, storage, networking, and
topology design from one Web UI and API.

**Technical Preview** · [Release status](https://github.com/o3kio/chv/blob/HEAD/docs/release/current-status.md) · [Quick start](#quick-start) · [Documentation](#documentation) · [Architecture](https://github.com/o3kio/chv/blob/HEAD/docs/ARCHITECTURE.md)

*Demo environment with example data. CHV currently ships as a single-host
deployment; this image does not imply multi-host support.
[Capture provenance](https://github.com/o3kio/chv/blob/HEAD/docs/assets/readme/PROVENANCE.md).*

## Why CHV

- **Run Cloud Hypervisor VMs from one control plane.** Create, start, stop, and
  inspect workloads without hand-writing VMM commands or per-VM scripts.
- **Design the topology before you apply it.** Start from a seeded topology,
  validate it, and work through plan and drift views in the Architecture
  Designer.
- **Operate the stack from one place.** VM lifecycle, serial console, storage,
  networking, tasks, events, and alerts share one UI and one API.

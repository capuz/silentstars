---
repo: "cirunlabs/meda"
name: "meda"
description: "Cloud-Hypervisor VM management."
readmeQualityOk: true
url: "https://github.com/cirunlabs/meda"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-07-20T15:10:28Z"
lastCommitAt: "2026-11-30T11:40:59Z"
lastReleaseAt: "2026-05-17T23:14:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 67
undervaluedScore: 64
maintainers: ["aktech"]
openGraphImageUrl: "https://opengraph.githubassets.com/167b86782c4b95f86cb91fdab7683befbbd82ab1c9d418f9f204823e7a083e43/cirunlabs/meda"
---

**Cloud-Hypervisor VM management**

  > ⚠️ **Alpha Software**: Meda is currently in alpha. Features and APIs may change.

---

## What is Meda?

Meda is a wrapper around Cloud-Hypervisor that provides CLI and REST API management for micro-VMs with support for OCI images.

**Features:**
- VM lifecycle management (create, start, stop, delete)
- Sub-second VM boot via snapshot/restore (auto-template fast path on `meda run`)
- One-shot `meda run --ssh` to spin up a VM and drop into a shell
- OCI image support (pull, push, run from container registries)
- REST API with Swagger documentation
- Per-VM Linux network namespace for concurrent isolation (50+ VMs in parallel)
- Packer integration for automated builds

## Quick Start

### 🚀 One-Command Install

```bash
curl -fsSL https://raw.githubusercontent.com/cirunlabs/meda/main/scripts/install-release.sh | bash
```

Or with wget:
```bash
wget -qO- https://raw.githubusercontent.com/cirunlabs/meda/main/scripts/install-release.sh | bash
```

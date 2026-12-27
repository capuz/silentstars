---
repo: "qarax/qarax"
name: "qarax"
description: "soon"
readmeQualityOk: true
url: "https://github.com/qarax/qarax"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
topics: ["hacktoberfest", "firecracker", "virtualization", "rust", "axum"]
stars: 10
forks: 4
openIssues: 4
closedIssues: 86
watchers: 1
contributors: 3
recentReleases: 1
createdAt: "2020-06-05T17:03:54Z"
lastCommitAt: "2026-12-27T07:48:19Z"
lastReleaseAt: "2026-12-24T05:54:57Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 98
undervaluedScore: 80
maintainers: ["bennyz", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4b31eb8f46cfa3b0f14c3749d4ae6d656025b511ac3b98f51b7ef91c46cced0c/qarax/qarax"
discussionCount: 1
---

# qarax

qarax is a management platform for virtual machines running on Cloud Hypervisor and Firecracker.

## Architecture

qarax consists of two main components:

- **[qarax](https://github.com/qarax/qarax/blob/HEAD/qarax/)** (control plane) -- Axum REST API server managing VM and host lifecycle, backed by PostgreSQL
- **[qarax-node](https://github.com/qarax/qarax/blob/HEAD/qarax-node/)** (data plane) -- gRPC service running on hypervisor hosts, managing VM execution via Cloud Hypervisor and Firecracker

Supporting crates:

- **[cli](https://github.com/qarax/qarax/blob/HEAD/cli/)** -- Command-line client for the qarax API
- **[qarax-init](https://github.com/qarax/qarax/blob/HEAD/qarax-init/)** -- Minimal PID 1 init process for OCI-booted VMs
- **[common](https://github.com/qarax/qarax/blob/HEAD/common/)** -- Shared logging and telemetry helpers

Communication flow: control plane -> gRPC (`proto/node.proto`) -> qarax-node -> selected hypervisor backend.

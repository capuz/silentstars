---
repo: "kchaitanya863/boxr"
name: "boxr"
description: "A fast, lightweight, rootless OCI container engine, image builder, and compose orchestrator written in Rust"
readmeQualityOk: true
url: "https://github.com/kchaitanya863/boxr"
language: "Rust"
languages: ["Rust", "Go"]
languagePcts: [58, 24]
topics: ["container-runtime", "containers", "oci", "rootless", "rust"]
stars: 6
forks: 0
openIssues: 17
closedIssues: 539
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-11T06:16:05Z"
lastCommitAt: "2026-12-27T10:34:26Z"
lastReleaseAt: "2026-09-15T07:26:22Z"
status: "thriving"
tags: ["hidden_gem", "funded", "under_pressure"]
healthScore: 97
undervaluedScore: 53
maintainers: ["kchaitanya863", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/59d6c8b5842f3ce2606e756b3a0d80c3854c65bb166be35bedacf1afefcfd107/kchaitanya863/boxr"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/boxr"]
discussionCount: 3
---

# boxr 📦

A fast, lightweight, production-grade **Open Container Initiative (OCI)** compliant container engine, image builder, compose orchestrator, and runtime written in **Rust**.

> **Note**: `boxr` is currently in **Beta**. We are actively hardening features, testing parity workloads, and welcoming community contributions and feedback!

## Demo

*Pull, run, and manage rootless containers — no daemon, no sudo. Recorded with `boxr` 0.1.43 on Linux.*

`boxr` is designed to be **rootless by default** and built from scratch with custom implementations:
1. **Rootless by Default**: User namespaces (`CLONE_NEWUSER`) with `uid_map` and `gid_map` mapping the unprivileged user to container root (UID 0), capability dropping (dropping `CAP_SYS_ADMIN`, `CAP_SYS_RAWIO`, etc.), and default seccomp profiles without requiring `sudo`/root.
2. **Copy-on-Write / OverlayFS Driver**: Native OverlayFS (`lowerdir`, `upperdir`, `workdir`, `merged`) with custom fast hardlink CoW trees for instant sub-millisecond container startup and near-zero disk usage.
3.

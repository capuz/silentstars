---
repo: "seaweedfs/seaweed-block"
name: "seaweed-block"
description: "Block Storage for Kubernetes and Agent System"
readmeQualityOk: true
url: "https://github.com/seaweedfs/seaweed-block"
language: "Go"
languages: ["Go"]
languagePcts: [90]
stars: 9
forks: 1
openIssues: 59
closedIssues: 34
watchers: 1
contributors: 5
recentReleases: 3
createdAt: "2026-04-11T21:21:08Z"
lastCommitAt: "2026-12-02T09:05:13Z"
lastReleaseAt: "2026-12-01T19:58:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 55
maintainers: ["pingqiu", "pingqiu-cpu"]
openGraphImageUrl: "https://opengraph.githubassets.com/f69e97efd6a88e78b8d70b54d339c1ca678515935a38c0ddca83b0b46079d551/seaweedfs/seaweed-block"
---

# Seaweed Block

**Block storage for AI agent workspaces at local-disk speed, with snapshots, restore and moves backed by your own
[SeaweedFS](https://github.com/seaweedfs/seaweedfs).** Each sandbox or microVM gets a plain virtio block disk. Writes
and `fsync` complete on the host's local disk; cuts copy the changed data to SeaweedFS in the background. Losing the
host loses what was written since the last successful cut: normally about a day with the default schedule (one
snapshot a day), not a guaranteed bound; `--chunk-capture-interval` (5 minutes or more) cuts more often. The same core serves Kubernetes block volumes (alpha).

**Branches.** `main` is v1.1 in development: it is not a release, and the store format it writes may change
before v1.1. Do not run it for data you keep. v1.0.x releases ship from the `release-1.0` branch.

## Install

The binaries are `blockmaster`, `blockvolume` and the `sw-block` CLI. The commands on this page are for v1.0.0.
**Option 1:** copy them from the v1.0.0 image,
`ghcr.io/seaweedfs/seaweed-block:v1.0.0` (index digest
`sha256:648980beb519a086349d44367e9d19ba6ae94b8939456ae3eb7b7bb5e4b3b28b`):

---
repo: "dasomel/nfs-quota-agent"
name: "nfs-quota-agent"
description: "NFS Quota Agent for Kubernetes - Enforce storage quotas on NFS PVs"
readmeQualityOk: true
url: "https://github.com/dasomel/nfs-quota-agent"
language: "Go"
languages: ["Go", "Python"]
languagePcts: [62, 22]
stars: 5
forks: 0
openIssues: 3
closedIssues: 29
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-01-24T23:38:08Z"
lastCommitAt: "2026-12-15T23:34:50Z"
lastReleaseAt: "2026-09-03T15:22:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 71
maintainers: ["dasomel", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0d07d6f10174a2546e84984c58aeca7ee4592a240f37af1d5685bcfb1d4ef8fb/dasomel/nfs-quota-agent"
---

# NFS Quota Agent

English | [한국어](https://github.com/dasomel/nfs-quota-agent/blob/HEAD/README-ko.md)

A Kubernetes agent that automatically enforces filesystem project quotas for NFS-based PersistentVolumes. This agent runs on NFS server nodes and ensures storage limits are enforced at the filesystem level. Supports **XFS**, **ext4**, and **Btrfs** filesystems.

> **Project status: Beta.** Core quota enforcement for XFS, ext4, and Btrfs is complete and exercised against real kernels in CI (see [docs/IMPLEMENTATION-STATUS.md](https://github.com/dasomel/nfs-quota-agent/blob/HEAD/docs/IMPLEMENTATION-STATUS.md)), and releases are signed and reproducible. The `QuotaPolicy` CRD is still `v1alpha1` and may change incompatibly before v1.0; production use should pin a chart version and review the [CNCF readiness tracker](https://github.com/dasomel/nfs-quota-agent/blob/HEAD/docs/cncf-readiness-draft.md).

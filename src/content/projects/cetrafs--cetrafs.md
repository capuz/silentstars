---
repo: "cetrafs/cetrafs"
name: "cetrafs"
description: "kernel and userspace code for cetrafs, a clustered, shared-disk filesystem for Linux"
readmeQualityOk: true
url: "https://github.com/cetrafs/cetrafs"
homepage: "https://cetrafs.com/"
language: "Shell"
languages: ["Shell", "C"]
languagePcts: [48, 45]
topics: ["clustered-filesystem", "filesystem", "iscsi", "multipath", "promox", "qemu", "qemu-kvm", "san", "shared-storage", "virtualization"]
stars: 75
forks: 4
openIssues: 0
closedIssues: 9
watchers: 3
contributors: 2
recentReleases: 10
createdAt: "2026-10-22T12:24:17Z"
lastCommitAt: "2026-12-22T20:01:14Z"
lastReleaseAt: "2026-11-24T16:29:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 42
maintainers: ["ctrix"]
openGraphImageUrl: "https://opengraph.githubassets.com/764f4bf009351700d6618e30b6315aeaf1b1b737d9bb951a0efb891631cadff4/cetrafs/cetrafs"
discussionCount: 8
---

# cetrafs

A clustered, **shared-disk** filesystem for Linux — a modern, open
alternative to VMFS. Several nodes mount one shared block device (an iSCSI
or Fibre Channel LUN) at the same time, each running a different subset of
the workload, with VM disk images (raw/vmdk) living directly on the one
volume — the way VMFS backs vSphere.

It is an out-of-tree kernel module (`kmod/`) plus the userspace tools
`mkfs.cetra`, `fsck.cetra`, `growfs.cetra`, `defrag.cetra`, `label.cetra`,
`resnap.cetra` and `caw-probe.cetra` (`userspace/`), each with a man page, and a udev rule
that names volumes in `/dev/disk/by-uuid` and `/dev/disk/by-label`. Nodes coordinate
through the storage itself — one atomic SCSI COMPARE AND WRITE per
contested claim, the same idea as VMFS's ATS — not over a network.

> **Found it useful?** A **star** on
> [GitHub](https://github.com/cetrafs/cetrafs) helps the project reach
> the people it is built for — and tells me it is working as expected,
> which is hard to learn any other way.

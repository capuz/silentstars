---
repo: "jasoncheng7115/jt-pve-storage-synology"
name: "jt-pve-storage-synology"
description: "Synology NAS SAN/iSCSI Storage Plugin for Proxmox VE"
readmeQualityOk: true
url: "https://github.com/jasoncheng7115/jt-pve-storage-synology"
homepage: "https://jasoncheng7115.github.io/jt-pve-storage-synology/"
language: "Perl"
languages: ["Perl"]
languagePcts: [96]
topics: ["dsm", "iscsi", "proxmoxve", "synology"]
stars: 7
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-06T05:34:08Z"
lastCommitAt: "2026-12-03T02:54:13Z"
lastReleaseAt: "2026-08-06T07:40:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 24
maintainers: ["jasoncheng7115"]
openGraphImageUrl: "https://opengraph.githubassets.com/4320e8a2277a00f84a6de75f950cf2e62949edcd3b8a4e2c154e3cee5b0d8d80/jasoncheng7115/jt-pve-storage-synology"
---

# jt-pve-storage-synology

**Proxmox VE uses Synology SAN Manager over iSCSI directly as its VM storage back end.**

Every Proxmox VE VM disk maps to one thin LUN on the Synology NAS. So
creating, removing, resizing, cloning, snapshotting and rolling back a VM all
drive the NAS's own LUN features, instead of carving one large shared LUN up
with LVM on the PVE side.

**No extra LVM storage layer, and no LUNs to manage by hand.**

PVE 9 · Shared Storage · Live Migration · Snapshot / Rollback · Clone ·
Backup / Restore · Multipath.

[English](https://github.com/jasoncheng7115/jt-pve-storage-synology/blob/HEAD/README.md) · [繁體中文](https://github.com/jasoncheng7115/jt-pve-storage-synology/blob/HEAD/README_zh-TW.md) · **[Documentation site](https://jasoncheng7115.github.io/jt-pve-storage-synology/)**

---

## Which Proxmox VE operations work

Every row was driven on real hardware, from the web interface and from the
command line, for virtual machines and for containers alike. The rows that are
not a yes say why.

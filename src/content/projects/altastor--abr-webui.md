---
repo: "AltaStor/abr-webui"
name: "abr-webui"
description: "AltaStor Backup & Replication Web UI"
readmeQualityOk: true
url: "https://github.com/AltaStor/abr-webui"
homepage: "https://altastor.com/product/backup-replication"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["backup", "backup-restore", "backup-solution", "backup-tool", "backup-utility", "esxi", "s3-backup", "vsphere", "backup-script", "hyper-v"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 6
recentReleases: 3
createdAt: "2026-08-04T18:07:04Z"
lastCommitAt: "2026-12-31T10:51:16Z"
lastReleaseAt: "2026-12-28T16:44:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 59
maintainers: ["jhalta", "dlalta"]
openGraphImageUrl: "https://opengraph.githubassets.com/7bb66ba5a2814fb6b466ad924d62d7a4e4f019e4855c6f718fb022cb238f7a0e/AltaStor/abr-webui"
---

# AltaStor Web Console

The web UI for **AltaStor** — free, open-source VMware, Hyper-V and Proxmox VE backup & replication.
Sealed in stone: immutable, recoverable, and run on your own servers.

This is a React + TypeScript single-page app that acts as a pure client of
the Python FastAPI orchestrator (`python/srv`) shipped alongside it in the
main AltaStor repository. It talks to the orchestrator's `/api/v1/*` REST
API and renders no data of its own.

## Features

- **Dashboard** — backup server health and backup posture at a glance
- **Backups** (`/jobs`) — backup jobs and the restore points they produce,
  backup copy jobs that copy them into another repository, and replication
  jobs that keep a replica of a VM on a target host
- **Activity** — running and historical runs of every job
- **Restore** — restoring VMs from restore points, in place or to a new location
- **Inventory** — VMware vCenter/ESXi, Hyper-V hosts and failover clusters,
  and Proxmox VE clusters, and the VMs they run
- **Repositories** — local, SMB and S3 repositories (with Object Lock), and the
  default one new backup jobs start on
- **Logs** — the backup server's system log and audit log, and the support…

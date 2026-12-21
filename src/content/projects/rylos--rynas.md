---
repo: "rylos/rynas"
name: "rynas"
description: "Modular NAS manager for Debian: web UI, storage, shares, snapshots, network (also on Synology hardware) Rust + WebAssembly."
readmeQualityOk: true
url: "https://github.com/rylos/rynas"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
topics: ["debian", "homelab", "homeserver", "nas", "synology", "synology-nas"]
stars: 31
forks: 3
openIssues: 1
closedIssues: 14
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-11-05T15:22:47Z"
lastCommitAt: "2026-12-21T19:50:25Z"
lastReleaseAt: "2026-11-14T07:12:46Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 98
undervaluedScore: 47
maintainers: ["rylos"]
openGraphImageUrl: "https://opengraph.githubassets.com/ebcc7b59049ebc19eaa26e0a1206236f7c08d74a94bde78288c628ea91ba31f1/rylos/rynas"
fundingLinks: ["GITHUB:https://github.com/rylos", "CUSTOM:https://www.paypal.com/paypalme/marcoziliani78", "CUSTOM:https://github.com/rylos/.github/blob/main/DONATE.md#ethereum"]
---

Flexible RAID, shares, snapshots, backups, Docker apps and HTTPS from one web interface.<br>
Written in Rust. Built for power users, usable by anyone.

Install Debian your way, add one package, and the server becomes a NAS you run from the
browser. Underneath it is all plain Debian: mdadm, LVM, btrfs, Samba, NFS, systemd, Docker Compose.

> **Note**
>
> **Beta.** Every main feature is in place and runs daily on real NAS hardware; expect rough
> edges until 1.0, and keep backups.

## Light, measured

| | |
|---|---|
| **Idle memory** | **~16 MB** of its own memory for the whole manager: daemon 10 MB + web server 6 MB (~51 MB resident with the program code: 40 + 11) |
| **API answers** | **0.5 ms** for the full storage tree (median of 20 requests) |
| **Download** | one **39 MB** `.deb`; the whole interface loads as **~2 MB** of compressed WebAssembly |
| **Runs daily on** | a 2014 dual-core Celeron J1800 with **2 GB of RAM**, with room to spare |

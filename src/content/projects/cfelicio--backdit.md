---
repo: "cfelicio/Backdit"
name: "Backdit"
description: "Encrypted, peer-to-peer offsite backup storage in Rust."
readmeQualityOk: true
url: "https://github.com/cfelicio/Backdit"
homepage: "https://backdit.org"
language: "Rust"
languages: ["Rust"]
languagePcts: [85]
topics: ["agplv3", "backup", "encryption", "erasure-coding", "libp2p", "nas", "offsite-backup", "p2p", "rust", "self-hosted"]
stars: 7
forks: 1
openIssues: 1
closedIssues: 15
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-24T03:33:55Z"
lastCommitAt: "2026-12-29T18:02:15Z"
lastReleaseAt: "2026-12-04T00:22:53Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 66
maintainers: ["cfelicio", "pontiadic42"]
openGraphImageUrl: "https://opengraph.githubassets.com/08f1baf23a9ca167b76bdaeea04b6ff9f443ed23aa94cbd78e44205040454890/cfelicio/Backdit"
discussionCount: 0
---

# Backdit

**Encrypted, tokenless peer-to-peer offsite backup storage layer written in Rust.**

**Website & Documentation:** [backdit.org](https://backdit.org)

Backdit is delivered as a **single self-contained binary** with an **embedded React/Vite Web UI**. You contribute disk space to peers and store encrypted, erasure-coded offsite backups in return, accounted bilaterally in `GiB-hours` without tokens, blockchains, or central servers.

> **Caution**
>
> ## Early Alpha / Unaudited Software (`v0.1.24`)
>
> Backdit is **early alpha, unaudited software**. It has NOT undergone an independent cryptographic or security audit, and real-world WAN soak testing across diverse residential ISPs is still ahead. Use at your own risk.
>
> - **Do NOT use Backdit as your only backup.** Keep independent local or offsite copies of your data.
> - **Treat on-disk and wire formats as pre-1.0:** future alpha updates may require re-uploading data.
> - **Extra defense-in-depth:** Backdit pairs naturally with already-encrypted or archive-formatted outputs from tools like Restic, Borg, Kopia, Veeam, etc.

---

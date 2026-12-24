---
repo: "Kayamii/UniDisk"
name: "UniDisk"
description: "https://kayamii.github.io/UniDisk/"
readmeQualityOk: true
url: "https://github.com/Kayamii/UniDisk"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [64, 34]
stars: 13
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-06-06T10:52:17Z"
lastCommitAt: "2026-12-24T10:47:03Z"
lastReleaseAt: "2026-12-23T21:38:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 51
maintainers: ["Kayamii"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1261182469/d6e0f974-72f0-4467-bb74-c004e840d6c1"
---

# UniDisk — Infinite Cloud Storage

### ♾️ Turn unlimited free cloud accounts into one giant unified drive.

**Self-hosted storage aggregation.** Connect as many Google Drive, Dropbox,
OneDrive, Box, pCloud, and S3-compatible accounts as you want, and use them
together as a single, ever-growing storage pool — need more space? Just connect
another account. UniDisk stores only **metadata and orchestration**; your files
stay in your own provider accounts.

### [▶ Try the live demo](https://kayamii.github.io/UniDisk/)

*Runs entirely in your browser — no install, no sign-up, no server.*

---

## What it does

You probably have free space scattered across several cloud accounts — a couple
of Google accounts, a Dropbox, a OneDrive. UniDisk pools them into **one
filesystem**: you upload a file, it's automatically placed on whichever account
has room; you browse, search, preview, and download everything from one place,
without caring where each file physically lives.

```
 Google Drive (15 GB)  ┐
 Google Drive (15 GB)  ├──►  UniDisk pool  ──►  one unified drive, 37 GB total
 OneDrive     (5 GB)   │     files spread automatically across accounts
 Dropbox      (2 GB)   ┘
```

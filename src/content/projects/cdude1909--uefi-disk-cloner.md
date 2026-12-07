---
repo: "Cdude1909/UEFI-DISK-CLONER"
name: "UEFI-DISK-CLONER"
description: "This tool enables bit-perfect imaging of storage devices in air-gapped, locked, or tamper-sensitive environments without requiring any operating system credentials."
readmeQualityOk: true
url: "https://github.com/Cdude1909/UEFI-DISK-CLONER"
language: "C"
languages: ["C"]
languagePcts: [93]
topics: ["digital-forensics", "disk-cloning", "forensic-imaging", "incident-response", "intel", "uefi", "crash-resumable-cloning", "cryptographic-hashing-", "low-level-system-access", "blackhat"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-06-20T17:45:33Z"
lastCommitAt: "2026-12-07T10:38:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 64
undervaluedScore: 13
maintainers: ["Cdude1909"]
openGraphImageUrl: "https://opengraph.githubassets.com/d0533167b6f77e7a2f25f1ba94d32b09b0bf19fd8244a74ee391f93b633694e4/Cdude1909/UEFI-DISK-CLONER"
---

A standalone UEFI application for forensic disk cloning, designed to operate at the firmware level. This tool enables bit-perfect imaging of storage devices in air-gapped, locked, or tamper-sensitive environments without requiring any operating system credentials.

---

### ⚠️ DISCLAIMER :
```
**IT DOES NOT DECRYPT THE ENCRYTPTED DISK [ BITLOCKER OR DISLOCKER or FILEVAULT ].
It will create replica of the disk in whichever state it was before the Shutdown.

** IT IS IN BETA STAGE , Please raise Queries if issues found.
```

## 🚀 Overview

The UEFI Disk Cloner is a forensic utility that executes as a `.efi` binary directly from the UEFI firmware. It bypasses the operating system entirely, providing unrestricted access to storage devices for digital forensics.

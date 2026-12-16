---
repo: "Reikooters/kerything"
name: "kerything"
description: "Kerything is a lightning-fast file search utility for Linux, inspired by Voidtools Everything. By performing low-level NTFS MFT and EXT4 inode scanning, it achieves sub-second indexing of millions of files. Built with Qt6 and KDE Frameworks, it brings instant search to the Linux desktop."
readmeQualityOk: true
url: "https://github.com/Reikooters/kerything"
language: "C++"
languages: ["C++"]
languagePcts: [97]
stars: 75
forks: 5
openIssues: 13
closedIssues: 9
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2026-01-01T06:17:39Z"
lastCommitAt: "2026-12-16T14:41:04Z"
lastReleaseAt: "2026-01-24T17:20:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 40
maintainers: ["Reikooters", "derickso", "VitroidFPV"]
openGraphImageUrl: "https://opengraph.githubassets.com/7f057e337aaa7650be3068ad5e3a209422c8cf9e6c6da7b55135e63a56a244bf/Reikooters/kerything"
---

# Kerything 🔍

Kerything is a fast Linux file search application built with C++26 and Qt 6.

Inspired by the Windows utility "Everything" by Voidtools, Kerything bypasses standard directory crawling where possible by reading the **NTFS Master File Table (MFT)** or scanning **EXT4 inodes** directly. This allows it to quickly index Linux block devices which use these filesystems.

For other mounted filesystems, Kerything can use Linux filesystem APIs to build an index without requiring filesystem-specific low-level scanner support.

Search is powered by fast in-memory bigram and trigram indexes to provide real-time results as you type.

Kerything currently supports indexing:

- EXT4
- NTFS
- Btrfs (mounted subvolumes only)
- Other mounted Linux filesystems through the generic mounted filesystem scanner

Low-level offline (unmounted) scanning is currently available for:

- EXT4
- NTFS

The name is a nod to the iconic "Everything" utility, while the 'K' prefix follows the long-standing naming tradition of the KDE community.

*Kerything is a community project and is not affiliated with Voidtools.*

## Desktop integration

Kerything can be built in two modes:

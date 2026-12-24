---
repo: "BAILYLEO987YT/VEILOS"
name: "VEILOS"
description: "an operating system designed to replace windows 11"
readmeQualityOk: true
url: "https://github.com/BAILYLEO987YT/VEILOS"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 1
createdAt: "2026-11-09T15:00:11Z"
lastCommitAt: "2026-12-24T10:45:14Z"
lastReleaseAt: "2026-12-24T10:49:57Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 52
maintainers: ["claude", "BAILYLEO987YT"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd805adb54a7ff62b9009f29cdbe521d94a10bfc764f3fe06f6dfe764a4eee70/BAILYLEO987YT/VEILOS"
---

# VEILOS

**A from-scratch operating system, written in Rust, that runs Windows programs natively and lets you switch between security and speed while it's running.**

*VEILOS in QEMU: its File Manager and terminal, with Windows' own `notepad.exe` below.*

[Try it](#try-it) · [What works](#what-works) · [Building](#building-from-source) · [Repository layout](#repository-layout) · [Documentation](#documentation) · [Roadmap](#roadmap)

> **Warning**
>
> **VEILOS is early and experimental.** It has checks to avoid harming the PC it runs on or the drives already in it (it only writes to its own volumes, unless you tell `INSTALL` to erase a disk), but not every case has been tested. On real hardware, use a test machine, or one whose data is backed up and replaceable.

> **Note**
>
> **It changes quickly, and it can't update itself yet.** To get a newer version, download it again. On an installed copy, `UPDATE <disk>` from a newer VEILOS on a USB stick keeps your users, files and settings.

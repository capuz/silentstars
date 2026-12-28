---
repo: "bobeire/opbs"
name: "opbs"
description: "Open Pickle Backup System: FOSS disk imaging, differential chains, AES-256-GCM encryption, WinFsp/FUSE mounts and bootable rescue media for Windows and Linux - with a headless CLI for scripted environments."
readmeQualityOk: true
url: "https://github.com/bobeire/opbs"
homepage: "https://bobeire.github.io/opbs/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["backup-tool", "backups", "bitrot-detection", "bitrot-protection", "cli", "cli-tool", "foss", "headless", "image-mounting", "macrium"]
stars: 23
forks: 2
openIssues: 0
closedIssues: 14
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-09-10T10:29:14Z"
lastCommitAt: "2026-12-28T13:31:46Z"
lastReleaseAt: "2026-12-08T14:14:06Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 100
undervaluedScore: 54
maintainers: ["bobeire"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1363921328/37b446cb-8ea7-420a-acd3-d6d294e2464c"
discussionCount: 3
---

# OPBS - Open Pickle Backup System

The ultimate FOSS imaging solution

A FOSS disk imaging backup solution for Windows and Linux (the Linux port is
experimental), inspired by Macrium Reflect - created by **RHITCS**, named in
honour of a certain well-preserved pickle.

Website: https://opbs.rhitcs.com

## Install

From [GitHub Releases](https://github.com/bobeire/opbs/releases/latest) —
same program, per platform:

- `OPBS-Setup-<version>.exe` — the Windows installer (per-machine, Start menu,
  file associations).
- `OPBS-Portable-<version>.exe` — single-file portable Windows build
  (self-extracting).
- `OPBS-Portable-<version>.zip` — the same portable app as a plain ZIP: unzip
  it to a folder you choose and run `OPBS.exe` from there. Use this one if the
  self-extracting exe is being quarantined — it unpacks to a fresh `%TEMP%`
  folder on every launch, which antivirus reputation engines dislike; a ZIP
  extracted once to a stable path does not.
- `OPBS-<version>.AppImage` / `OPBS-<version>.deb` — the Linux builds (the
  Linux port is experimental; see [Linux](#linux)).
